import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import { signInWithPopup, signOut } from 'firebase/auth';
import {
  BarChart3,
  Clock,
  Download,
  ExternalLink,
  LogOut,
  MousePointerClick,
  RefreshCw,
  Save,
  Settings,
  ShieldCheck,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { ADMIN_EMAIL, auth, googleProvider } from '../firebase/config';
import {
  fetchAllCounters,
  fetchRecentDailyStats,
  fetchRegistrations,
  isValidIsoCountdown,
  saveSiteSettings,
  TRACKED_CLICK_EVENTS,
  updateRegistrationStatus,
  deleteRegistration,
  getTodayDateKey,
  type CounterKey,
  type DailyStat,
  type RegistrationRecord,
  type RegistrationStatus,
  type SiteSettings,
} from '../firebase/analyticsAndSettings';
import { useSiteSettings } from '../context/SiteSettingsContext';

interface AdminModalProps {
  open: boolean;
  onClose: () => void;
}

type AdminTab = 'overview' | 'clicks' | 'leads' | 'settings';

const STATUS_LABELS: Record<RegistrationStatus, string> = {
  nouveau: 'Nouveau',
  contacte: 'Contacté',
  paye: 'Payé',
  annule: 'Annulé',
};

const STATUS_STYLES: Record<RegistrationStatus, string> = {
  nouveau: 'bg-blue-50 text-[#0B1F4B] border-blue-200',
  contacte: 'bg-sky-50 text-sky-800 border-sky-200',
  paye: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  annule: 'bg-slate-100 text-slate-600 border-slate-200',
};

function getWidthClass(ratio: number): string {
  if (ratio <= 0) return 'w-0';
  if (ratio < 0.08) return 'w-1/12';
  if (ratio < 0.17) return 'w-2/12';
  if (ratio < 0.25) return 'w-3/12';
  if (ratio < 0.34) return 'w-4/12';
  if (ratio < 0.42) return 'w-5/12';
  if (ratio < 0.5) return 'w-6/12';
  if (ratio < 0.59) return 'w-7/12';
  if (ratio < 0.67) return 'w-8/12';
  if (ratio < 0.75) return 'w-9/12';
  if (ratio < 0.84) return 'w-10/12';
  if (ratio < 0.92) return 'w-11/12';
  return 'w-full';
}

function getBarHeightClass(ratio: number): string {
  if (ratio <= 0) return 'h-1';
  if (ratio < 0.12) return 'h-4';
  if (ratio < 0.24) return 'h-7';
  if (ratio < 0.36) return 'h-10';
  if (ratio < 0.48) return 'h-14';
  if (ratio < 0.6) return 'h-[4.5rem]';
  if (ratio < 0.72) return 'h-22';
  if (ratio < 0.86) return 'h-26';
  return 'h-32';
}

function formatDayShort(dateKey: string): string {
  const parts = dateKey.split('-');
  if (parts.length !== 3) return dateKey;
  return `${parts[2]}/${parts[1]}`;
}

function formatTimestamp(date: Date | null): string {
  if (!date) return '—';
  return date.toLocaleString('fr-FR', {
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function toSafeWhatsappHref(rawPhone: string, fullName: string): string {
  const digits = rawPhone.replace(/[^\d]/g, '');
  const text = encodeURIComponent(
    `Bonjour ${fullName}, merci pour votre pré-inscription à la formation SaaS & IA de PROJECT ACHIEVEMENT CONSULTING ACADEMY. Comment puis-je vous aider à finaliser votre place ?`
  );
  return `https://wa.me/${digits}?text=${text}`;
}

function escapeCsvCell(value: string): string {
  const safe = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  return `"${safe.replace(/"/g, '""')}"`;
}

function toDatetimeLocalValue(iso: string): string {
  if (!iso) return '';
  const ms = Date.parse(iso);
  if (Number.isNaN(ms)) return '';
  const dt = new Date(ms);
  const y = dt.getFullYear();
  const m = String(dt.getMonth() + 1).padStart(2, '0');
  const d = String(dt.getDate()).padStart(2, '0');
  const hh = String(dt.getHours()).padStart(2, '0');
  const mm = String(dt.getMinutes()).padStart(2, '0');
  return `${y}-${m}-${d}T${hh}:${mm}`;
}

function fromDatetimeLocalValue(localVal: string): string {
  const trimmed = localVal.trim();
  if (!trimmed) return '';
  const dt = new Date(trimmed);
  if (Number.isNaN(dt.getTime())) return '';
  return dt.toISOString();
}

export function AdminModal({ open, onClose }: AdminModalProps) {
  const { settings, refreshSettings, authUser, authReady, isAdminUser } =
    useSiteSettings();

  const [tab, setTab] = useState<AdminTab>('overview');
  const [signingIn, setSigningIn] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [loadingData, setLoadingData] = useState(false);
  const [dataError, setDataError] = useState<string | null>(null);
  const [counters, setCounters] = useState<Partial<Record<CounterKey, number>>>({});
  const [dailyStats, setDailyStats] = useState<DailyStat[]>([]);
  const [registrations, setRegistrations] = useState<RegistrationRecord[]>([]);
  const [statusFilter, setStatusFilter] = useState<'tous' | RegistrationStatus>('tous');
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const [formState, setFormState] = useState<SiteSettings>(settings);
  const [savingSettings, setSavingSettings] = useState(false);
  const [saveFeedback, setSaveFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  useEffect(() => {
    setFormState(settings);
  }, [settings]);

  const loadDashboardData = useCallback(async () => {
    if (!isAdminUser) return;
    setLoadingData(true);
    setDataError(null);
    try {
      const [c, d, r] = await Promise.all([
        fetchAllCounters(),
        fetchRecentDailyStats(7),
        fetchRegistrations(),
        refreshSettings(),
      ]);
      setCounters(c);
      setDailyStats(d);
      setRegistrations(r);
    } catch {
      setDataError(
        'Impossible de charger les données pour le moment. Vérifie ta connexion et réessaie.'
      );
    } finally {
      setLoadingData(false);
    }
  }, [isAdminUser, refreshSettings]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (open && isAdminUser) {
      void loadDashboardData();
    }
  }, [open, isAdminUser, loadDashboardData]);

  const totalVisits = counters.visits ?? 0;
  const totalClicks = counters.clicks_total ?? 0;
  const ctr =
    totalVisits > 0 ? ((totalClicks / totalVisits) * 100).toFixed(1) : '0.0';
  const paidCount = useMemo(
    () => registrations.filter((r) => r.status === 'paye').length,
    [registrations]
  );

  const todayKey = getTodayDateKey();
  const todayStats = dailyStats.find((s) => s.dateKey === todayKey) ?? {
    dateKey: todayKey,
    visits: 0,
    clicks: 0,
  };

  const maxDailyValue = useMemo(
    () =>
      Math.max(
        1,
        ...dailyStats.map((d) => Math.max(d.visits, d.clicks))
      ),
    [dailyStats]
  );

  const rankedClicks = useMemo(() => {
    return TRACKED_CLICK_EVENTS.map((ev) => ({
      ...ev,
      count: counters[ev.key] ?? 0,
    })).sort((a, b) => b.count - a.count);
  }, [counters]);

  const maxClickCount = useMemo(
    () => Math.max(1, ...rankedClicks.map((r) => r.count)),
    [rankedClicks]
  );

  const filteredRegistrations = useMemo(() => {
    if (statusFilter === 'tous') return registrations;
    return registrations.filter((r) => r.status === statusFilter);
  }, [registrations, statusFilter]);

  if (!open) return null;

  const handleGoogleSignIn = async () => {
    setSigningIn(true);
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch {
      setAuthError(
        'Connexion Google annulée ou bloquée. Autorise les fenêtres pop-up puis réessaie.'
      );
    } finally {
      setSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    setAuthError(null);
    setSaveFeedback(null);
    setPendingDeleteId(null);
    await signOut(auth);
  };

  const handleStatusChange = async (
    id: string,
    nextStatus: RegistrationStatus
  ) => {
    setUpdatingId(id);
    setDataError(null);
    try {
      await updateRegistrationStatus(id, nextStatus);
      setRegistrations((prev) =>
        prev.map((row) =>
          row.id === id ? { ...row, status: nextStatus } : row
        )
      );
    } catch {
      setDataError('Impossible de mettre à jour ce statut.');
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDeleteConfirm = async (id: string) => {
    setUpdatingId(id);
    setDataError(null);
    try {
      await deleteRegistration(id);
      setRegistrations((prev) => prev.filter((row) => row.id !== id));
      setPendingDeleteId(null);
    } catch {
      setDataError('Impossible de supprimer cette fiche.');
    } finally {
      setUpdatingId(null);
    }
  };

  const handleExportCsv = () => {
    const header = [
      'Date',
      'Nom complet',
      'WhatsApp',
      'E-mail',
      'Formule envisagée',
      'Matériel',
      'Idée de projet',
      'Statut',
    ];
    const rows = registrations.map((r) => [
      formatTimestamp(r.createdAt),
      r.fullName,
      r.whatsappNumber,
      r.email,
      r.formulaInterest,
      r.hardware,
      r.projectIdea,
      STATUS_LABELS[r.status],
    ]);
    const csv = [header, ...rows]
      .map((line) => line.map(escapeCsvCell).join(';'))
      .join('\n');

    const blob = new Blob([`\uFEFF${csv}`], {
      type: 'text/csv;charset=utf-8;',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `inscriptions-pac-academy-${getTodayDateKey()}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleSaveSettings = async (e: FormEvent) => {
    e.preventDefault();
    setSaveFeedback(null);

    const waTrim = formState.whatsappGroupUrl.trim();
    const chTrim = formState.chariowUrl.trim();
    if (waTrim && !/^https:\/\/.+$/.test(waTrim)) {
      setSaveFeedback({
        type: 'error',
        text: 'Le lien WhatsApp doit commencer par https:// ou rester vide.',
      });
      return;
    }
    if (chTrim && !/^https:\/\/.+$/.test(chTrim)) {
      setSaveFeedback({
        type: 'error',
        text: 'Le lien Chariow doit commencer par https:// ou rester vide.',
      });
      return;
    }

    const countdownEndTrim = formState.countdownEndAt.trim();
    if (formState.countdownEnabled && !countdownEndTrim) {
      setSaveFeedback({
        type: 'error',
        text: 'Choisis une date et une heure de fin pour activer le compte à rebours.',
      });
      return;
    }
    if (countdownEndTrim && !isValidIsoCountdown(countdownEndTrim)) {
      setSaveFeedback({
        type: 'error',
        text: 'La date de fin du compte à rebours n’est pas valide.',
      });
      return;
    }

    setSavingSettings(true);
    const res = await saveSiteSettings(formState);
    if (res.ok) {
      await refreshSettings();
      setSaveFeedback({
        type: 'success',
        text: 'Réglages enregistrés et appliqués en direct sur le site.',
      });
    } else {
      setSaveFeedback({
        type: 'error',
        text: 'Échec de la sauvegarde. Vérifie ta connexion puis réessaie.',
      });
    }
    setSavingSettings(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#071433]/80 p-3 backdrop-blur-sm sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-modal-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-[#2563EB]/50 bg-[#f5f7fa] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 bg-[#0B1F4B] px-5 py-4 text-white sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#2563EB]/50 bg-[#2563EB]/15 text-[#38BDF8]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <p className="font-display text-[11px] font-semibold uppercase tracking-[0.08em] text-[#38BDF8]">
                Espace Administration
              </p>
              <h2
                id="admin-modal-title"
                className="font-display text-base font-extrabold text-white sm:text-lg"
              >
                PAC Academy — Tableau de bord
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {isAdminUser && (
              <>
                <button
                  type="button"
                  onClick={() => void loadDashboardData()}
                  disabled={loadingData}
                  aria-label="Actualiser les données"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/85 transition-colors hover:bg-white/10 disabled:opacity-50"
                >
                  <RefreshCw
                    className={`h-4 w-4 ${loadingData ? 'animate-spin' : ''}`}
                  />
                </button>
                <button
                  type="button"
                  onClick={() => void handleSignOut()}
                  aria-label="Se déconnecter"
                  className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/20 px-3 text-xs font-semibold text-white/90 transition-colors hover:bg-white/10"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Déconnexion</span>
                </button>
              </>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer l’administration"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/85 transition-colors hover:bg-white/10"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Auth Gate */}
        {!authReady ? (
          <div className="flex flex-1 items-center justify-center p-12 text-sm text-[#5c6880]">
            Vérification de la session...
          </div>
        ) : !authUser ? (
          <div className="flex flex-1 flex-col items-center justify-center bg-white px-6 py-14 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#2563EB]/40 bg-[#EEF4FF] text-[#0B1F4B]">
              <ShieldCheck className="h-8 w-8 text-[#2563EB]" />
            </div>
            <h3 className="mt-5 font-display text-xl font-extrabold text-[#0B1F4B]">
              Connexion administrateur sécurisée
            </h3>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-[#5c6880]">
              Connecte-toi avec ton compte Google autorisé ({ADMIN_EMAIL}) pour
              consulter les visiteurs, les clics, les pré-inscriptions et piloter
              la promotion en direct.
            </p>
            {authError && (
              <p
                role="alert"
                className="mt-4 max-w-md rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-medium text-red-700"
              >
                {authError}
              </p>
            )}
            <button
              type="button"
              onClick={() => void handleGoogleSignIn()}
              disabled={signingIn}
              className="mt-6 inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full bg-[#2563EB] px-7 py-3 text-sm font-extrabold text-white shadow-md shadow-[#2563EB]/30 transition-colors hover:bg-[#1D4ED8] disabled:opacity-60"
            >
              <span>
                {signingIn ? 'Connexion en cours...' : 'Se connecter avec Google'}
              </span>
            </button>
          </div>
        ) : !isAdminUser ? (
          <div className="flex flex-1 flex-col items-center justify-center bg-white px-6 py-14 text-center">
            <h3 className="font-display text-xl font-extrabold text-[#0B1F4B]">
              Accès refusé
            </h3>
            <p className="mt-2 max-w-md text-sm text-[#5c6880]">
              Le compte connecté ({authUser.email ?? 'inconnu'}) n’est pas
              autorisé à accéder à l’administration. Connecte-toi avec{' '}
              <strong className="text-[#0B1F4B]">{ADMIN_EMAIL}</strong>.
            </p>
            <button
              type="button"
              onClick={() => void handleSignOut()}
              className="mt-6 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#0B1F4B] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#132c66]"
            >
              <LogOut className="h-4 w-4" />
              <span>Changer de compte Google</span>
            </button>
          </div>
        ) : (
          <>
            {/* Navigation Tabs */}
            <div className="flex gap-1 overflow-x-auto border-b border-[#dfe4ec] bg-white px-4 pt-3 sm:px-6">
              {(
                [
                  { id: 'overview', label: 'Vue d’ensemble', icon: BarChart3 },
                  { id: 'clicks', label: 'Clics', icon: MousePointerClick },
                  {
                    id: 'leads',
                    label: `Inscriptions (${registrations.length})`,
                    icon: Users,
                  },
                  { id: 'settings', label: 'Réglages', icon: Settings },
                ] as const
              ).map((item) => {
                const Icon = item.icon;
                const active = tab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTab(item.id)}
                    className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap border-b-2 px-3.5 pb-3 pt-1.5 text-xs font-bold transition-colors sm:text-sm ${
                      active
                        ? 'border-[#2563EB] text-[#0B1F4B]'
                        : 'border-transparent text-[#5c6880] hover:text-[#0B1F4B]'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6">
              {dataError && (
                <div
                  role="alert"
                  className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
                >
                  {dataError}
                </div>
              )}

              {/* Tab 1: Overview */}
              {tab === 'overview' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
                    <div className="rounded-2xl border border-[#dfe4ec] bg-white p-4">
                      <p className="text-xs font-semibold text-[#5c6880]">
                        Visiteurs totaux
                      </p>
                      <p className="mt-1.5 font-display text-2xl font-extrabold text-[#0B1F4B] tabular-figures sm:text-3xl">
                        {totalVisits}
                      </p>
                      <p className="mt-1 text-[11px] text-[#5c6880] tabular-figures">
                        Aujourd’hui : {todayStats.visits}
                      </p>
                    </div>

                    <div className="rounded-2xl border border-[#dfe4ec] bg-white p-4">
                      <p className="text-xs font-semibold text-[#5c6880]">
                        Clics totaux
                      </p>
                      <p className="mt-1.5 font-display text-2xl font-extrabold text-[#0B1F4B] tabular-figures sm:text-3xl">
                        {totalClicks}
                      </p>
                      <p className="mt-1 text-[11px] text-[#5c6880] tabular-figures">
                        Aujourd’hui : {todayStats.clicks}
                      </p>
                    </div>

                    <div className="rounded-2xl border border-[#dfe4ec] bg-white p-4">
                      <p className="text-xs font-semibold text-[#5c6880]">
                        Taux de clic
                      </p>
                      <p className="mt-1.5 font-display text-2xl font-extrabold text-[#2563EB] tabular-figures sm:text-3xl">
                        {ctr} %
                      </p>
                      <p className="mt-1 text-[11px] text-[#5c6880]">
                        Clics / visiteurs
                      </p>
                    </div>

                    <div className="rounded-2xl border border-[#2563EB]/50 bg-[#0B1F4B] p-4 text-white">
                      <p className="text-xs font-semibold text-[#38BDF8]">
                        Places payées
                      </p>
                      <p className="mt-1.5 font-display text-2xl font-extrabold text-[#38BDF8] tabular-figures sm:text-3xl">
                        {paidCount}
                      </p>
                      <p className="mt-1 text-[11px] text-white/75 tabular-figures">
                        Sur {registrations.length} fiches reçues
                      </p>
                    </div>
                  </div>

                  {/* Quick promo status banner */}
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#dfe4ec] bg-white px-5 py-4">
                    <div>
                      <p className="font-display text-sm font-bold text-[#0B1F4B]">
                        Promotion 10 premiers inscrits :{' '}
                        <span
                          className={
                            settings.promoActive
                              ? 'text-emerald-700'
                              : 'text-slate-600'
                          }
                        >
                          {settings.promoActive ? 'ACTIVE' : 'DÉSACTIVÉE'}
                        </span>
                      </p>
                      <p className="mt-0.5 text-xs text-[#5c6880]">
                        {settings.promoActive
                          ? 'Les tarifs promotionnels sont actuellement affichés à tous les visiteurs.'
                          : 'Seuls les tarifs normaux sont actuellement affichés sur la page.'}
                      </p>
                      <p className="mt-1 text-xs font-medium text-[#0B1F4B]">
                        Compte à rebours :{' '}
                        <span
                          className={
                            settings.countdownEnabled &&
                            settings.countdownEndAt &&
                            Date.parse(settings.countdownEndAt) > Date.now()
                              ? 'font-bold text-emerald-700'
                              : 'text-[#5c6880]'
                          }
                        >
                          {settings.countdownEnabled && settings.countdownEndAt
                            ? Date.parse(settings.countdownEndAt) > Date.now()
                              ? `ACTIF (fin le ${formatTimestamp(
                                  new Date(settings.countdownEndAt)
                                )})`
                              : 'EXPIRÉ (masqué automatiquement)'
                            : 'Désactivé'}
                        </span>
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setTab('settings')}
                      className="rounded-full border border-[#0B1F4B]/20 px-4 py-2 text-xs font-bold text-[#0B1F4B] transition-colors hover:border-[#0B1F4B]"
                    >
                      Modifier la promo
                    </button>
                  </div>

                  {/* 7-day chart */}
                  <div className="rounded-2xl border border-[#dfe4ec] bg-white p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display text-sm font-extrabold text-[#0B1F4B]">
                        Activité des 7 derniers jours
                      </h3>
                      <div className="flex items-center gap-4 text-[11px] font-semibold text-[#5c6880]">
                        <span className="inline-flex items-center gap-1.5">
                          <span className="h-2.5 w-2.5 rounded-sm bg-[#0B1F4B]" />
                          Visites
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <span className="h-2.5 w-2.5 rounded-sm bg-[#2563EB]" />
                          Clics
                        </span>
                      </div>
                    </div>

                    <div className="mt-6 grid grid-cols-7 items-end gap-2 sm:gap-4">
                      {dailyStats.map((day) => (
                        <div
                          key={day.dateKey}
                          className="flex flex-col items-center gap-2"
                        >
                          <div className="flex h-32 items-end justify-center gap-1">
                            <div
                              title={`${day.visits} visite(s)`}
                              className={`w-3 rounded-t-md bg-[#0B1F4B] transition-all sm:w-4 ${getBarHeightClass(
                                day.visits / maxDailyValue
                              )}`}
                            />
                            <div
                              title={`${day.clicks} clic(s)`}
                              className={`w-3 rounded-t-md bg-[#2563EB] transition-all sm:w-4 ${getBarHeightClass(
                                day.clicks / maxDailyValue
                              )}`}
                            />
                          </div>
                          <div className="text-center">
                            <p className="text-[10px] font-bold text-[#0B1F4B] tabular-figures sm:text-xs">
                              {formatDayShort(day.dateKey)}
                            </p>
                            <p className="text-[10px] text-[#5c6880] tabular-figures">
                              {day.visits}/{day.clicks}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 2: Clicks */}
              {tab === 'clicks' && (
                <div className="rounded-2xl border border-[#dfe4ec] bg-white p-5">
                  <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="font-display text-sm font-extrabold text-[#0B1F4B]">
                        Détail des clics par bouton et formule
                      </h3>
                      <p className="text-xs text-[#5c6880]">
                        Compteurs réels cumulés depuis la mise en ligne.
                      </p>
                    </div>
                    <span className="font-display text-xs font-extrabold text-[#2563EB] tabular-figures">
                      Total : {totalClicks} clics
                    </span>
                  </div>

                  <div className="space-y-4">
                    {rankedClicks.map((item) => {
                      const ratio = item.count / maxClickCount;
                      return (
                        <div key={item.key} className="space-y-1.5">
                          <div className="flex items-center justify-between gap-3 text-xs sm:text-sm">
                            <span className="font-semibold text-[#0B1F4B]">
                              {item.label}
                              <span className="ml-2 text-[11px] font-normal text-[#8a94a8]">
                                {item.category}
                              </span>
                            </span>
                            <span className="shrink-0 font-display font-extrabold text-[#0B1F4B] tabular-figures">
                              {item.count}
                            </span>
                          </div>
                          <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#edf0f5]">
                            <div
                              className={`h-full rounded-full ${
                                item.category === 'Formules'
                                  ? 'bg-[#2563EB]'
                                  : 'bg-[#0B1F4B]'
                              } ${getWidthClass(ratio)}`}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Tab 3: Leads */}
              {tab === 'leads' && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {(
                        ['tous', 'nouveau', 'contacte', 'paye', 'annule'] as const
                      ).map((key) => {
                        const active = statusFilter === key;
                        return (
                          <button
                            key={key}
                            type="button"
                            onClick={() => setStatusFilter(key)}
                            className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                              active
                                ? 'bg-[#0B1F4B] text-white'
                                : 'border border-[#dfe4ec] bg-white text-[#3b4760] hover:border-[#0B1F4B]'
                            }`}
                          >
                            {key === 'tous' ? 'Tous' : STATUS_LABELS[key]}
                          </button>
                        );
                      })}
                    </div>

                    <button
                      type="button"
                      onClick={handleExportCsv}
                      disabled={registrations.length === 0}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#2563EB] px-4 py-2 text-xs font-extrabold text-white transition-colors hover:bg-[#1D4ED8] disabled:opacity-50"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>Exporter CSV</span>
                    </button>
                  </div>

                  {filteredRegistrations.length === 0 ? (
                    <div className="rounded-2xl border border-[#dfe4ec] bg-white p-10 text-center text-sm text-[#5c6880]">
                      Aucune pré-inscription trouvée pour ce filtre.
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {filteredRegistrations.map((lead) => (
                        <article
                          key={lead.id}
                          className="rounded-2xl border border-[#dfe4ec] bg-white p-4 sm:p-5"
                        >
                          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                            <div className="min-w-0 space-y-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <h4 className="font-display text-sm font-extrabold text-[#0B1F4B] sm:text-base">
                                  {lead.fullName}
                                </h4>
                                <span
                                  className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${STATUS_STYLES[lead.status]}`}
                                >
                                  {STATUS_LABELS[lead.status]}
                                </span>
                                <span className="text-[11px] text-[#8a94a8] tabular-figures">
                                  {formatTimestamp(lead.createdAt)}
                                </span>
                              </div>
                              <p className="text-xs font-semibold text-[#3b4760]">
                                WhatsApp : {lead.whatsappNumber}
                                {lead.email ? ` · ${lead.email}` : ''}
                              </p>
                              <p className="text-xs text-[#5c6880]">
                                <strong className="text-[#0B1F4B]">
                                  Formule :
                                </strong>{' '}
                                {lead.formulaInterest}
                              </p>
                              <p className="text-xs text-[#5c6880]">
                                <strong className="text-[#0B1F4B]">
                                  Matériel :
                                </strong>{' '}
                                {lead.hardware}
                              </p>
                              {lead.projectIdea && (
                                <p className="text-xs italic text-[#3b4760]">
                                  « {lead.projectIdea} »
                                </p>
                              )}
                            </div>

                            <div className="flex shrink-0 flex-wrap items-center gap-2">
                              <select
                                value={lead.status}
                                disabled={updatingId === lead.id}
                                aria-label={`Statut pour ${lead.fullName}`}
                                onChange={(e) =>
                                  void handleStatusChange(
                                    lead.id,
                                    e.target.value as RegistrationStatus
                                  )
                                }
                                className="min-h-[38px] rounded-lg border border-[#dfe4ec] bg-[#f8fafc] px-2.5 text-xs font-bold text-[#0B1F4B] focus:border-[#2563EB] focus:outline-none"
                              >
                                <option value="nouveau">Nouveau</option>
                                <option value="contacte">Contacté</option>
                                <option value="paye">Payé</option>
                                <option value="annule">Annulé</option>
                              </select>

                              <a
                                href={toSafeWhatsappHref(
                                  lead.whatsappNumber,
                                  lead.fullName
                                )}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#0B1F4B]/20 bg-white px-3 text-xs font-bold text-[#0B1F4B] hover:border-[#0B1F4B]"
                              >
                                <span>WhatsApp</span>
                                <ExternalLink className="h-3.5 w-3.5" />
                              </a>

                              {pendingDeleteId === lead.id ? (
                                <div className="inline-flex items-center gap-1">
                                  <button
                                    type="button"
                                    disabled={updatingId === lead.id}
                                    onClick={() =>
                                      void handleDeleteConfirm(lead.id)
                                    }
                                    className="min-h-[38px] rounded-lg bg-red-600 px-3 text-xs font-bold text-white hover:bg-red-700"
                                  >
                                    Confirmer
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setPendingDeleteId(null)}
                                    className="min-h-[38px] rounded-lg border border-[#dfe4ec] px-2.5 text-xs font-semibold text-[#5c6880]"
                                  >
                                    Annuler
                                  </button>
                                </div>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => setPendingDeleteId(lead.id)}
                                  aria-label={`Supprimer ${lead.fullName}`}
                                  className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-lg border border-[#dfe4ec] text-[#5c6880] hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </button>
                              )}
                            </div>
                          </div>
                        </article>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Tab 4: Settings */}
              {tab === 'settings' && (
                <form
                  onSubmit={(e) => void handleSaveSettings(e)}
                  className="space-y-5 rounded-2xl border border-[#dfe4ec] bg-white p-5 sm:p-6"
                >
                  <div>
                    <h3 className="font-display text-sm font-extrabold text-[#0B1F4B]">
                      Paramètres en direct du site
                    </h3>
                    <p className="mt-0.5 text-xs text-[#5c6880]">
                      Les modifications s’appliquent immédiatement pour tous les
                      visiteurs sans redéployer le site.
                    </p>
                  </div>

                  {saveFeedback && (
                    <div
                      role="status"
                      className={`rounded-xl border px-4 py-3 text-xs font-semibold sm:text-sm ${
                        saveFeedback.type === 'success'
                          ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                          : 'border-red-200 bg-red-50 text-red-700'
                      }`}
                    >
                      {saveFeedback.text}
                    </div>
                  )}

                  {/* Promo Toggle */}
                  <label className="flex cursor-pointer items-start justify-between gap-4 rounded-xl border border-[#2563EB]/45 bg-[#EEF4FF] p-4">
                    <div>
                      <p className="font-display text-sm font-extrabold text-[#0B1F4B]">
                        Promotion 10 premiers inscrits
                      </p>
                      <p className="mt-0.5 text-xs text-[#3b4760]">
                        Active ou masque les tarifs promotionnels sur toute la
                        page (Hero, formules, SAAS DEVELOPER PREMIUM, tableau
                        promo, barre mobile).
                      </p>
                    </div>
                    <input
                      type="checkbox"
                      checked={formState.promoActive}
                      onChange={(e) =>
                        setFormState((prev) => ({
                          ...prev,
                          promoActive: e.target.checked,
                        }))
                      }
                      className="mt-1 h-5 w-5 shrink-0 accent-[#0B1F4B]"
                    />
                  </label>

                  {/* Countdown Timer Settings */}
                  <div className="space-y-3 rounded-xl border border-[#2563EB]/35 bg-[#f4f7fb] p-4">
                    <label className="flex cursor-pointer items-start justify-between gap-4">
                      <div className="flex items-start gap-2.5">
                        <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                        <div>
                          <p className="font-display text-sm font-extrabold text-[#0B1F4B]">
                            Compte à rebours réel (urgence)
                          </p>
                          <p className="mt-0.5 text-xs text-[#475569]">
                            Affiche un vrai compte à rebours basé sur la date et
                            l’heure ci-dessous (Hero + bandeau promo). Il se
                            masque automatiquement une fois l’échéance passée.
                          </p>
                        </div>
                      </div>
                      <input
                        type="checkbox"
                        checked={formState.countdownEnabled}
                        onChange={(e) =>
                          setFormState((prev) => ({
                            ...prev,
                            countdownEnabled: e.target.checked,
                          }))
                        }
                        className="mt-1 h-5 w-5 shrink-0 accent-[#2563EB]"
                      />
                    </label>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="admin-countdown-end"
                          className="block font-display text-xs font-bold text-[#0B1F4B]"
                        >
                          Date et heure de fin
                        </label>
                        <input
                          id="admin-countdown-end"
                          type="datetime-local"
                          value={toDatetimeLocalValue(formState.countdownEndAt)}
                          onChange={(e) =>
                            setFormState((prev) => ({
                              ...prev,
                              countdownEndAt: fromDatetimeLocalValue(
                                e.target.value
                              ),
                            }))
                          }
                          className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#dfe4ec] bg-white px-3.5 text-sm text-[#0B1F4B] focus:border-[#2563EB] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="admin-countdown-label"
                          className="block font-display text-xs font-bold text-[#0B1F4B]"
                        >
                          Texte affiché au-dessus
                        </label>
                        <input
                          id="admin-countdown-label"
                          type="text"
                          maxLength={100}
                          value={formState.countdownLabel}
                          onChange={(e) =>
                            setFormState((prev) => ({
                              ...prev,
                              countdownLabel: e.target.value,
                            }))
                          }
                          placeholder="Fin de l’offre de lancement dans :"
                          className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#dfe4ec] bg-white px-3.5 text-sm text-[#0B1F4B] placeholder:text-[#8a94a8] focus:border-[#2563EB] focus:outline-none"
                        />
                      </div>
                    </div>

                    {formState.countdownEndAt && (
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
                        <span
                          className={
                            Date.parse(formState.countdownEndAt) > Date.now()
                              ? 'font-semibold text-emerald-700'
                              : 'font-semibold text-slate-600'
                          }
                        >
                          {Date.parse(formState.countdownEndAt) > Date.now()
                            ? `Échéance programmée : ${formatTimestamp(
                                new Date(formState.countdownEndAt)
                              )}`
                            : 'Cette date est déjà passée — le compte à rebours restera masqué.'}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setFormState((prev) => ({
                              ...prev,
                              countdownEnabled: false,
                              countdownEndAt: '',
                            }))
                          }
                          className="font-semibold text-[#2563EB] underline-offset-2 hover:underline"
                        >
                          Effacer la date
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Announcement Banner */}
                  <div className="space-y-3 rounded-xl border border-[#dfe4ec] bg-[#f8fafc] p-4">
                    <label className="flex cursor-pointer items-center justify-between gap-3">
                      <span className="font-display text-sm font-bold text-[#0B1F4B]">
                        Afficher une bannière d’annonce en haut du site
                      </span>
                      <input
                        type="checkbox"
                        checked={formState.announcementEnabled}
                        onChange={(e) =>
                          setFormState((prev) => ({
                            ...prev,
                            announcementEnabled: e.target.checked,
                          }))
                        }
                        className="h-5 w-5 shrink-0 accent-[#0B1F4B]"
                      />
                    </label>
                    <input
                      type="text"
                      maxLength={200}
                      value={formState.announcementText}
                      onChange={(e) =>
                        setFormState((prev) => ({
                          ...prev,
                          announcementText: e.target.value,
                        }))
                      }
                      placeholder="Ex. Prochaine session en direct : lundi 12 janvier à 19h (heure Cameroun)"
                      className="min-h-[44px] w-full rounded-xl border border-[#dfe4ec] bg-white px-3.5 text-sm text-[#0B1F4B] placeholder:text-[#8a94a8] focus:border-[#2563EB] focus:outline-none"
                    />
                  </div>

                  {/* Next Session Date */}
                  <div>
                    <label
                      htmlFor="admin-next-session"
                      className="block font-display text-xs font-bold text-[#0B1F4B]"
                    >
                      Date de prochaine session (optionnel)
                    </label>
                    <input
                      id="admin-next-session"
                      type="text"
                      maxLength={100}
                      value={formState.nextSessionDate}
                      onChange={(e) =>
                        setFormState((prev) => ({
                          ...prev,
                          nextSessionDate: e.target.value,
                        }))
                      }
                      placeholder="Ex. 15 janvier 2027"
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#dfe4ec] bg-[#f8fafc] px-3.5 text-sm text-[#0B1F4B] placeholder:text-[#8a94a8] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                    />
                  </div>

                  {/* URL overrides */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="admin-wa-url"
                        className="block font-display text-xs font-bold text-[#0B1F4B]"
                      >
                        Lien groupe WhatsApp (remplacement)
                      </label>
                      <input
                        id="admin-wa-url"
                        type="url"
                        maxLength={300}
                        value={formState.whatsappGroupUrl}
                        onChange={(e) =>
                          setFormState((prev) => ({
                            ...prev,
                            whatsappGroupUrl: e.target.value,
                          }))
                        }
                        placeholder="Laisser vide pour garder le lien officiel"
                        className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#dfe4ec] bg-[#f8fafc] px-3.5 text-sm text-[#0B1F4B] placeholder:text-[#8a94a8] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="admin-chariow-url"
                        className="block font-display text-xs font-bold text-[#0B1F4B]"
                      >
                        Lien Chariow (remplacement)
                      </label>
                      <input
                        id="admin-chariow-url"
                        type="url"
                        maxLength={300}
                        value={formState.chariowUrl}
                        onChange={(e) =>
                          setFormState((prev) => ({
                            ...prev,
                            chariowUrl: e.target.value,
                          }))
                        }
                        placeholder="Laisser vide pour garder le lien officiel"
                        className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#dfe4ec] bg-[#f8fafc] px-3.5 text-sm text-[#0B1F4B] placeholder:text-[#8a94a8] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end pt-2">
                    <button
                      type="submit"
                      disabled={savingSettings}
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#2563EB] px-7 py-2.5 text-sm font-extrabold text-white shadow-md shadow-[#2563EB]/30 transition-colors hover:bg-[#1D4ED8] disabled:opacity-60"
                    >
                      <Save className="h-4 w-4" />
                      <span>
                        {savingSettings ? 'Enregistrement...' : 'Enregistrer'}
                      </span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
