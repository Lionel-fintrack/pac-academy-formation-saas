import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  increment,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
} from 'firebase/firestore';
import {
  db,
  handleFirestoreError,
  OperationType,
} from './config';

export interface SiteSettings {
  promoActive: boolean;
  announcementEnabled: boolean;
  announcementText: string;
  nextSessionDate: string;
  whatsappGroupUrl: string;
  chariowUrl: string;
  countdownEnabled: boolean;
  countdownEndAt: string;
  countdownLabel: string;
}

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  promoActive: true,
  announcementEnabled: false,
  announcementText: '',
  nextSessionDate: '',
  whatsappGroupUrl: '',
  chariowUrl: '',
  countdownEnabled: false,
  countdownEndAt: '',
  countdownLabel: 'Fin de l’offre de lancement dans :',
};

export type RegistrationStatus = 'nouveau' | 'contacte' | 'paye' | 'annule';

export interface RegistrationRecord {
  id: string;
  fullName: string;
  whatsappNumber: string;
  email: string;
  formulaInterest: string;
  hardware: string;
  projectIdea: string;
  status: RegistrationStatus;
  createdAt: Date | null;
  updatedAt: Date | null;
}

export interface DailyStat {
  dateKey: string;
  visits: number;
  clicks: number;
}

export type ClickEventKey =
  | 'click_whatsapp_group'
  | 'click_whatsapp_contact'
  | 'click_chariow_direct'
  | 'click_chariow_checkout'
  | 'click_formule1'
  | 'click_formule2'
  | 'click_formule3'
  | 'click_formule4'
  | 'click_saas_developer_premium'
  | 'click_option_coaching'
  | 'click_option_android'
  | 'click_faq';

export type CounterKey =
  | 'visits'
  | 'clicks_total'
  | 'registrations_submitted'
  | ClickEventKey;

export const TRACKED_CLICK_EVENTS: Array<{
  key: ClickEventKey;
  label: string;
  category: 'WhatsApp' | 'Paiement' | 'Formules' | 'Autres';
}> = [
  {
    key: 'click_whatsapp_group',
    label: 'Boutons « Rejoindre WhatsApp »',
    category: 'WhatsApp',
  },
  {
    key: 'click_whatsapp_contact',
    label: 'Contact direct WhatsApp (+237 686 939 143)',
    category: 'WhatsApp',
  },
  {
    key: 'click_chariow_checkout',
    label: 'Bouton « Continuer vers Chariow » (modale)',
    category: 'Paiement',
  },
  {
    key: 'click_chariow_direct',
    label: 'Lien Chariow direct (bandeau)',
    category: 'Paiement',
  },
  {
    key: 'click_formule1',
    label: 'Formule 1 — Visioconférence collective',
    category: 'Formules',
  },
  {
    key: 'click_formule2',
    label: 'Formule 2 — Visioconférence + accompagnement',
    category: 'Formules',
  },
  {
    key: 'click_formule3',
    label: 'Formule 3 — Présentiel collectif',
    category: 'Formules',
  },
  {
    key: 'click_formule4',
    label: 'Formule 4 — Présentiel individuel Premium',
    category: 'Formules',
  },
  {
    key: 'click_saas_developer_premium',
    label: 'SAAS DEVELOPER PREMIUM (offre phare)',
    category: 'Formules',
  },
  {
    key: 'click_option_coaching',
    label: 'Option : 2 semaines d’accompagnement',
    category: 'Autres',
  },
  {
    key: 'click_option_android',
    label: 'Option : Module Android natif',
    category: 'Autres',
  },
  {
    key: 'click_faq',
    label: 'Ouvertures de questions FAQ',
    category: 'Autres',
  },
];

const VISIT_SESSION_KEY = 'paca_visit_recorded_v1';

export function getTodayDateKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getRecentDateKeys(days = 7): string[] {
  const keys: string[] = [];
  const base = new Date();
  base.setHours(12, 0, 0, 0);
  for (let i = days - 1; i >= 0; i -= 1) {
    const dt = new Date(base);
    dt.setDate(base.getDate() - i);
    const y = dt.getFullYear();
    const m = String(dt.getMonth() + 1).padStart(2, '0');
    const d = String(dt.getDate()).padStart(2, '0');
    keys.push(`${y}-${m}-${d}`);
  }
  return keys;
}

function getErrorCode(err: unknown): string {
  if (typeof err === 'object' && err !== null && 'code' in err) {
    return String((err as { code?: unknown }).code ?? '');
  }
  return '';
}

function sanitizeHttpsUrl(raw: string): string {
  const trimmed = raw.trim().slice(0, 300);
  if (!trimmed) return '';
  return /^https:\/\/.+$/.test(trimmed) ? trimmed : '';
}

const ISO_DATE_RE =
  /^(|[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}(:[0-9]{2}(\.[0-9]+)?)?(Z|[+-][0-9]{2}:[0-9]{2})?)$/;

export function isValidIsoCountdown(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return true;
  if (trimmed.length > 40 || !ISO_DATE_RE.test(trimmed)) return false;
  return !Number.isNaN(Date.parse(trimmed));
}

function sanitizeIsoCountdown(raw: string): string {
  const trimmed = raw.trim().slice(0, 40);
  if (!trimmed) return '';
  return isValidIsoCountdown(trimmed) ? trimmed : '';
}

function sanitizeRegistrationId(): string {
  const rand =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID().replace(/-/g, '')
      : `${Date.now()}_${Math.random().toString(36).slice(2, 12)}`;
  return `reg_${rand}`.slice(0, 128);
}

/**
 * Blind +1 increment compatible with strict Firestore security rules
 * where public visitors cannot read counters.
 */
async function incrementCounterBlind(counterId: CounterKey): Promise<void> {
  const ref = doc(db, 'analytics_counters', counterId);
  try {
    await updateDoc(ref, {
      count: increment(1),
      updatedAt: serverTimestamp(),
    });
    return;
  } catch (err) {
    const code = getErrorCode(err);
    if (code !== 'not-found') {
      return;
    }
  }

  try {
    await setDoc(ref, {
      count: 1,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    const code = getErrorCode(err);
    if (code === 'permission-denied' || code === 'already-exists') {
      try {
        await updateDoc(ref, {
          count: increment(1),
          updatedAt: serverTimestamp(),
        });
      } catch {
        // Ignore transient write conflict
      }
    }
  }
}

/**
 * Blind daily rollup +1 increment compatible with strict Firestore security rules.
 */
async function incrementDailyBlind(field: 'visits' | 'clicks'): Promise<void> {
  const ref = doc(db, 'analytics_daily', getTodayDateKey());
  try {
    await updateDoc(ref, {
      [field]: increment(1),
      updatedAt: serverTimestamp(),
    });
    return;
  } catch (err) {
    const code = getErrorCode(err);
    if (code !== 'not-found') {
      return;
    }
  }

  const initialPayload =
    field === 'visits'
      ? { visits: 1, clicks: 0, updatedAt: serverTimestamp() }
      : { visits: 0, clicks: 1, updatedAt: serverTimestamp() };

  try {
    await setDoc(ref, initialPayload);
  } catch (err) {
    const code = getErrorCode(err);
    if (code === 'permission-denied' || code === 'already-exists') {
      try {
        await updateDoc(ref, {
          [field]: increment(1),
          updatedAt: serverTimestamp(),
        });
      } catch {
        // Ignore transient write conflict
      }
    }
  }
}

export async function recordVisitOnce(): Promise<void> {
  try {
    if (window.sessionStorage.getItem(VISIT_SESSION_KEY) === '1') {
      return;
    }
    window.sessionStorage.setItem(VISIT_SESSION_KEY, '1');
  } catch {
    // Proceed even if sessionStorage is unavailable
  }

  await Promise.allSettled([
    incrementCounterBlind('visits'),
    incrementDailyBlind('visits'),
  ]);
}

export function trackClickEvent(eventKey: ClickEventKey): void {
  void Promise.allSettled([
    incrementCounterBlind(eventKey),
    incrementCounterBlind('clicks_total'),
    incrementDailyBlind('clicks'),
  ]);
}

export async function fetchSiteSettings(): Promise<SiteSettings> {
  try {
    const snap = await getDoc(doc(db, 'site_settings', 'main'));
    if (!snap.exists()) {
      return { ...DEFAULT_SITE_SETTINGS };
    }
    const data = snap.data();
    return {
      promoActive:
        typeof data.promoActive === 'boolean'
          ? data.promoActive
          : DEFAULT_SITE_SETTINGS.promoActive,
      announcementEnabled:
        typeof data.announcementEnabled === 'boolean'
          ? data.announcementEnabled
          : false,
      announcementText:
        typeof data.announcementText === 'string'
          ? data.announcementText
          : '',
      nextSessionDate:
        typeof data.nextSessionDate === 'string' ? data.nextSessionDate : '',
      whatsappGroupUrl:
        typeof data.whatsappGroupUrl === 'string' ? data.whatsappGroupUrl : '',
      chariowUrl: typeof data.chariowUrl === 'string' ? data.chariowUrl : '',
      countdownEnabled:
        typeof data.countdownEnabled === 'boolean'
          ? data.countdownEnabled
          : false,
      countdownEndAt:
        typeof data.countdownEndAt === 'string' ? data.countdownEndAt : '',
      countdownLabel:
        typeof data.countdownLabel === 'string'
          ? data.countdownLabel
          : DEFAULT_SITE_SETTINGS.countdownLabel,
    };
  } catch {
    return { ...DEFAULT_SITE_SETTINGS };
  }
}

export async function saveSiteSettings(
  next: SiteSettings
): Promise<{ ok: true } | { ok: false; message: string }> {
  const path = 'site_settings/main';
  const payload = {
    promoActive: Boolean(next.promoActive),
    announcementEnabled: Boolean(next.announcementEnabled),
    announcementText: next.announcementText.trim().slice(0, 200),
    nextSessionDate: next.nextSessionDate.trim().slice(0, 100),
    whatsappGroupUrl: sanitizeHttpsUrl(next.whatsappGroupUrl),
    chariowUrl: sanitizeHttpsUrl(next.chariowUrl),
    countdownEnabled: Boolean(next.countdownEnabled),
    countdownEndAt: sanitizeIsoCountdown(next.countdownEndAt),
    countdownLabel: next.countdownLabel.trim().slice(0, 100),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'site_settings', 'main'), payload);
    return { ok: true };
  } catch (err) {
    const info = handleFirestoreError(err, OperationType.WRITE, path);
    return { ok: false, message: info.error };
  }
}

export async function submitRegistrationToFirestore(input: {
  fullName: string;
  whatsappNumber: string;
  email: string;
  formulaInterest: string;
  hardware: string;
  projectIdea: string;
}): Promise<boolean> {
  const cleanName = input.fullName.trim().slice(0, 120);
  const cleanPhone = input.whatsappNumber.trim().slice(0, 32);
  const cleanEmailRaw = input.email.trim().slice(0, 160);
  const cleanEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmailRaw)
    ? cleanEmailRaw
    : '';
  const cleanFormula = (input.formulaInterest.trim() || 'Non précisée').slice(
    0,
    180
  );
  const cleanHardware = (input.hardware.trim() || 'Non précisé').slice(0, 80);
  const cleanIdea = input.projectIdea.trim().slice(0, 500);

  if (cleanName.length < 2 || cleanPhone.length < 8) {
    return false;
  }

  const id = sanitizeRegistrationId();
  try {
    await setDoc(doc(db, 'registrations', id), {
      fullName: cleanName,
      whatsappNumber: cleanPhone,
      email: cleanEmail,
      formulaInterest: cleanFormula,
      hardware: cleanHardware,
      projectIdea: cleanIdea,
      status: 'nouveau',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    void incrementCounterBlind('registrations_submitted');
    return true;
  } catch {
    return false;
  }
}

export async function fetchAllCounters(): Promise<
  Partial<Record<CounterKey, number>>
> {
  try {
    const snap = await getDocs(
      query(collection(db, 'analytics_counters'), limit(50))
    );
    const result: Partial<Record<CounterKey, number>> = {};
    snap.forEach((docSnap) => {
      const data = docSnap.data();
      if (typeof data.count === 'number') {
        result[docSnap.id as CounterKey] = data.count;
      }
    });
    return result;
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, 'analytics_counters');
    throw err;
  }
}

export async function fetchRecentDailyStats(days = 7): Promise<DailyStat[]> {
  try {
    const snap = await getDocs(
      query(collection(db, 'analytics_daily'), limit(30))
    );
    const map = new Map<string, DailyStat>();
    snap.forEach((docSnap) => {
      const data = docSnap.data();
      map.set(docSnap.id, {
        dateKey: docSnap.id,
        visits: typeof data.visits === 'number' ? data.visits : 0,
        clicks: typeof data.clicks === 'number' ? data.clicks : 0,
      });
    });

    return getRecentDateKeys(days).map(
      (dateKey) => map.get(dateKey) ?? { dateKey, visits: 0, clicks: 0 }
    );
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, 'analytics_daily');
    throw err;
  }
}

function toJsDate(value: unknown): Date | null {
  if (value instanceof Timestamp) return value.toDate();
  return null;
}

export async function fetchRegistrations(): Promise<RegistrationRecord[]> {
  try {
    const snap = await getDocs(
      query(
        collection(db, 'registrations'),
        orderBy('createdAt', 'desc'),
        limit(100)
      )
    );
    const rows: RegistrationRecord[] = [];
    snap.forEach((docSnap) => {
      const data = docSnap.data();
      const rawStatus = data.status;
      const status: RegistrationStatus =
        rawStatus === 'contacte' ||
        rawStatus === 'paye' ||
        rawStatus === 'annule'
          ? rawStatus
          : 'nouveau';
      rows.push({
        id: docSnap.id,
        fullName: typeof data.fullName === 'string' ? data.fullName : '',
        whatsappNumber:
          typeof data.whatsappNumber === 'string' ? data.whatsappNumber : '',
        email: typeof data.email === 'string' ? data.email : '',
        formulaInterest:
          typeof data.formulaInterest === 'string' ? data.formulaInterest : '',
        hardware: typeof data.hardware === 'string' ? data.hardware : '',
        projectIdea:
          typeof data.projectIdea === 'string' ? data.projectIdea : '',
        status,
        createdAt: toJsDate(data.createdAt),
        updatedAt: toJsDate(data.updatedAt),
      });
    });
    return rows;
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, 'registrations');
    throw err;
  }
}

export async function updateRegistrationStatus(
  id: string,
  status: RegistrationStatus
): Promise<void> {
  try {
    await updateDoc(doc(db, 'registrations', id), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `registrations/${id}`);
    throw err;
  }
}

export async function deleteRegistration(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'registrations', id));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `registrations/${id}`);
    throw err;
  }
}
