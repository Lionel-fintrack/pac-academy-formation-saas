import { useEffect, useState, type FormEvent } from 'react';
import { ArrowRight, X } from 'lucide-react';
import {
  buildWhatsAppContactUrl,
  siteConfig,
} from '../config/siteConfig';
import { useSiteSettings } from '../context/SiteSettingsContext';
import { submitRegistrationToFirestore } from '../firebase/analyticsAndSettings';
import { Icon3D } from './Icon3D';

export interface RegistrationSubmission {
  fullName: string;
  whatsappNumber: string;
  email: string;
  formulaInterest: string;
  hardware: string;
  projectIdea: string;
  submittedAt: string;
}

const STORAGE_KEY = 'paca_whatsapp_registration_v1';

const FORMULA_OPTIONS = [
  "Je souhaite d'abord découvrir les modalités",
  'Formule 1 — Visioconférence collective (25 000 FCFA promo / 35 000 FCFA normal)',
  'Formule 2 — Visioconférence + accompagnement (50 000 FCFA promo / 65 000 FCFA normal)',
  'Formule 3 — Présentiel collectif (60 000 FCFA promo / 75 000 FCFA normal)',
  'Formule 4 — Présentiel individuel Premium (120 000 FCFA promo / 150 000 FCFA normal)',
  'SAAS DEVELOPER PREMIUM (150 000 FCFA promo / 180 000 FCFA normal)',
] as const;

interface WhatsAppRegistrationModalProps {
  open: boolean;
  onClose: () => void;
}

export function WhatsAppRegistrationModal({
  open,
  onClose,
}: WhatsAppRegistrationModalProps) {
  const [fullName, setFullName] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [email, setEmail] = useState('');
  const [formulaInterest, setFormulaInterest] = useState<string>(
    FORMULA_OPTIONS[0]
  );
  const [hardware, setHardware] = useState('Téléphone Android uniquement');
  const [projectIdea, setProjectIdea] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedData, setSubmittedData] =
    useState<RegistrationSubmission | null>(null);
  const { whatsappGroupUrl, trackClick } = useSiteSettings();

  useEffect(() => {
    if (!open) return;

    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as RegistrationSubmission;
        if (parsed?.fullName && parsed?.whatsappNumber) {
          setFullName(parsed.fullName);
          setWhatsappNumber(parsed.whatsappNumber);
          setEmail(parsed.email ?? '');
          setFormulaInterest(parsed.formulaInterest ?? FORMULA_OPTIONS[0]);
          setHardware(parsed.hardware ?? 'Téléphone Android uniquement');
          setProjectIdea(parsed.projectIdea ?? '');
          setSubmittedData(parsed);
        }
      }
    } catch {
      // Ignore storage access errors
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const groupUrl = whatsappGroupUrl;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanName = fullName.trim();
    const cleanPhone = whatsappNumber.trim();
    const cleanEmail = email.trim();
    const cleanIdea = projectIdea.trim();

    if (cleanName.length < 2) {
      setError('Veuillez renseigner votre nom complet.');
      return;
    }

    const digitsCount = cleanPhone.replace(/[^\d]/g, '').length;
    if (digitsCount < 8) {
      setError('Veuillez saisir un numéro WhatsApp valide (au moins 8 chiffres).');
      return;
    }

    if (cleanEmail.length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError("Veuillez saisir une adresse e-mail valide ou laisser ce champ vide.");
      return;
    }

    setError(null);
    const submission: RegistrationSubmission = {
      fullName: cleanName,
      whatsappNumber: cleanPhone,
      email: cleanEmail,
      formulaInterest,
      hardware,
      projectIdea: cleanIdea,
      submittedAt: new Date().toISOString(),
    };

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(submission));
    } catch {
      // Ignore storage quota errors
    }

    void submitRegistrationToFirestore({
      fullName: submission.fullName,
      whatsappNumber: submission.whatsappNumber,
      email: submission.email,
      formulaInterest: submission.formulaInterest,
      hardware: submission.hardware,
      projectIdea: submission.projectIdea,
    });

    setSubmittedData(submission);
  };

  const handleEdit = () => {
    setSubmittedData(null);
    setError(null);
  };

  const buildLeadWhatsAppUrl = (data: RegistrationSubmission) => {
    const lines = [
      'Bonjour PROJECT ACHIEVEMENT CONSULTING ACADEMY, voici ma fiche d’inscription avant de rejoindre le groupe WhatsApp :',
      `• Nom : ${data.fullName}`,
      `• WhatsApp : ${data.whatsappNumber}`,
      data.email ? `• E-mail : ${data.email}` : null,
      `• Formule envisagée : ${data.formulaInterest}`,
      `• Matériel : ${data.hardware}`,
      data.projectIdea ? `• Idée / projet : ${data.projectIdea}` : null,
    ].filter(Boolean);
    return buildWhatsAppContactUrl(lines.join('\n'));
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#071433]/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="wa-registration-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-[#C6A45C]/50 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* En-tête bleu marine */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 bg-[#0B1F4B] px-6 py-5 text-white">
          <div className="flex items-center gap-3.5">
            <Icon3D
              name={submittedData ? 'check' : 'whatsapp'}
              size="md"
              tone={submittedData ? 'gold' : 'light'}
            />
            <div>
              <p className="font-display text-xs font-semibold uppercase tracking-[0.06em] text-[#C6A45C]">
                {submittedData
                  ? 'Accès au groupe débloqué'
                  : 'Pré-inscription rapide'}
              </p>
              <h3
                id="wa-registration-title"
                className="mt-0.5 font-display text-lg font-extrabold leading-snug text-white"
              >
                {submittedData
                  ? 'Ton inscription est prête !'
                  : 'Inscris-toi pour rejoindre le groupe WhatsApp'}
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer le formulaire"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 text-white/80 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Étape 1 : Formulaire */}
        {!submittedData ? (
          <form onSubmit={handleSubmit} noValidate className="space-y-4 p-6">
            <p className="text-sm leading-relaxed text-[#5c6880]">
              Renseigne ces quelques informations pour préparer ton entrée dans la communauté{' '}
              <strong className="text-[#0B1F4B]">
                {siteConfig.brand.name}
              </strong>
              . Le lien d’accès au groupe WhatsApp s’affichera immédiatement après validation.
            </p>

            {error && (
              <div
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
              >
                {error}
              </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="reg-fullname"
                  className="block font-display text-xs font-bold text-[#0B1F4B]"
                >
                  Nom complet <span className="text-[#a8863d]">*</span>
                </label>
                <input
                  id="reg-fullname"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Ex. Jean Kouassi"
                  autoComplete="name"
                  className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#dfe4ec] bg-[#f8fafc] px-3.5 py-2.5 text-sm text-[#0B1F4B] placeholder:text-[#8a94a8] focus:border-[#C6A45C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C6A45C]/30"
                />
              </div>

              <div>
                <label
                  htmlFor="reg-whatsapp"
                  className="block font-display text-xs font-bold text-[#0B1F4B]"
                >
                  Numéro WhatsApp <span className="text-[#a8863d]">*</span>
                </label>
                <input
                  id="reg-whatsapp"
                  type="tel"
                  required
                  value={whatsappNumber}
                  onChange={(e) => setWhatsappNumber(e.target.value)}
                  placeholder="Ex. +237 6XX XXX XXX"
                  autoComplete="tel"
                  className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#dfe4ec] bg-[#f8fafc] px-3.5 py-2.5 text-sm text-[#0B1F4B] placeholder:text-[#8a94a8] focus:border-[#C6A45C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C6A45C]/30"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="reg-email"
                className="block font-display text-xs font-bold text-[#0B1F4B]"
              >
                Adresse e-mail{' '}
                <span className="font-normal text-[#8a94a8]">(optionnel)</span>
              </label>
              <input
                id="reg-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Ex. nom@exemple.com"
                autoComplete="email"
                className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#dfe4ec] bg-[#f8fafc] px-3.5 py-2.5 text-sm text-[#0B1F4B] placeholder:text-[#8a94a8] focus:border-[#C6A45C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C6A45C]/30"
              />
            </div>

            <div>
              <label
                htmlFor="reg-formula"
                className="block font-display text-xs font-bold text-[#0B1F4B]"
              >
                Formule qui t’intéresse
              </label>
              <select
                id="reg-formula"
                value={formulaInterest}
                onChange={(e) => setFormulaInterest(e.target.value)}
                className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#dfe4ec] bg-[#f8fafc] px-3.5 py-2.5 text-sm text-[#0B1F4B] focus:border-[#C6A45C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C6A45C]/30"
              >
                {FORMULA_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="reg-hardware"
                className="block font-display text-xs font-bold text-[#0B1F4B]"
              >
                Matériel disponible
              </label>
              <select
                id="reg-hardware"
                value={hardware}
                onChange={(e) => setHardware(e.target.value)}
                className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#dfe4ec] bg-[#f8fafc] px-3.5 py-2.5 text-sm text-[#0B1F4B] focus:border-[#C6A45C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C6A45C]/30"
              >
                <option value="Téléphone Android uniquement">
                  Téléphone Android uniquement
                </option>
                <option value="Téléphone Android + ordinateur">
                  Téléphone Android + ordinateur
                </option>
                <option value="Ordinateur principalement">
                  Ordinateur principalement
                </option>
              </select>
            </div>

            <div>
              <label
                htmlFor="reg-idea"
                className="block font-display text-xs font-bold text-[#0B1F4B]"
              >
                As-tu déjà une idée de SaaS ou de projet ?{' '}
                <span className="font-normal text-[#8a94a8]">(optionnel)</span>
              </label>
              <textarea
                id="reg-idea"
                rows={2}
                value={projectIdea}
                onChange={(e) => setProjectIdea(e.target.value)}
                placeholder="Ex. Gestion de boutique, prise de rendez-vous, facturation..."
                className="mt-1.5 w-full resize-none rounded-xl border border-[#dfe4ec] bg-[#f8fafc] px-3.5 py-2.5 text-sm text-[#0B1F4B] placeholder:text-[#8a94a8] focus:border-[#C6A45C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C6A45C]/30"
              />
            </div>

            <button
              type="submit"
              className="mt-2 inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-full bg-[#C6A45C] px-6 py-3 text-sm font-extrabold text-[#0B1F4B] shadow-md shadow-[#C6A45C]/30 transition-colors hover:bg-[#d8ba78]"
            >
              <span>Valider et accéder au groupe WhatsApp</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </button>

            <p className="text-center text-xs text-[#5c6880]">
              Tes informations servent uniquement à préparer ton inscription et ton suivi.
            </p>
          </form>
        ) : (
          /* Étape 2 : Confirmation + Accès direct au groupe WhatsApp */
          <div className="space-y-5 p-6">
            <div className="rounded-2xl border border-[#C6A45C]/45 bg-[#fbf8f1] p-4 text-sm text-[#0B1F4B]">
              <p className="font-display font-bold">
                Merci {submittedData.fullName} !
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#3b4760] sm:text-sm">
                Tu peux maintenant rejoindre directement le groupe WhatsApp de la formation. Tu peux aussi transmettre ta fiche pré-remplie au contact officiel de l’académie pour faciliter ton suivi.
              </p>
            </div>

            <dl className="divide-y divide-[#edf0f5] rounded-2xl border border-[#dfe4ec] bg-[#f8fafc] px-4 py-1 text-xs sm:text-sm">
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-[#5c6880]">WhatsApp</dt>
                <dd className="font-semibold text-[#0B1F4B]">
                  {submittedData.whatsappNumber}
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="shrink-0 text-[#5c6880]">Formule</dt>
                <dd className="text-right font-semibold text-[#0B1F4B]">
                  {submittedData.formulaInterest}
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="shrink-0 text-[#5c6880]">Matériel</dt>
                <dd className="text-right font-semibold text-[#0B1F4B]">
                  {submittedData.hardware}
                </dd>
              </div>
              {submittedData.projectIdea && (
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="shrink-0 text-[#5c6880]">Projet</dt>
                  <dd className="text-right font-medium text-[#3b4760]">
                    {submittedData.projectIdea}
                  </dd>
                </div>
              )}
            </dl>

            <div className="flex flex-col gap-3">
              <a
                href={groupUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackClick('click_whatsapp_group')}
                className="inline-flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-full bg-[#C6A45C] px-6 py-3 text-sm font-extrabold text-[#0B1F4B] shadow-md shadow-[#C6A45C]/30 transition-colors hover:bg-[#d8ba78]"
              >
                <Icon3D name="whatsapp" size="xs" tone="light" />
                <span>Rejoindre le groupe WhatsApp maintenant</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </a>

              <a
                href={buildLeadWhatsAppUrl(submittedData)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackClick('click_whatsapp_contact')}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-[#0B1F4B]/20 bg-white px-5 py-2.5 text-xs font-bold text-[#0B1F4B] transition-colors hover:border-[#0B1F4B] sm:text-sm"
              >
                <span>
                  Envoyer ma fiche à l’académie ({siteConfig.whatsapp.contactNumberDisplay})
                </span>
              </a>
            </div>

            <div className="text-center">
              <button
                type="button"
                onClick={handleEdit}
                className="text-xs font-semibold text-[#5c6880] underline underline-offset-4 hover:text-[#0B1F4B]"
              >
                Modifier mes informations
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
