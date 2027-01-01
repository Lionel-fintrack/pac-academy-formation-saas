import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { OverviewSections } from './components/OverviewSections';
import { ProgrammeSection } from './components/ProgrammeSection';
import { ToolsSection } from './components/ToolsSection';
import { AndroidSection } from './components/AndroidSection';
import { OutcomesAndModalities } from './components/OutcomesAndModalities';
import { PricingSection } from './components/PricingSection';
import { RegistrationSection } from './components/RegistrationSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { LegalModal, type LegalDocType } from './components/LegalModal';
import { HtmlExportModal } from './components/HtmlExportModal';
import { MobileStickyBar } from './components/MobileStickyBar';
import { WhatsAppRegistrationModal } from './components/WhatsAppRegistrationModal';
import { AdminModal } from './components/AdminModal';
import {
  SiteSettingsProvider,
  useSiteSettings,
} from './context/SiteSettingsContext';

function AppShell() {
  const [activeLegalDoc, setActiveLegalDoc] = useState<LegalDocType>(null);
  const [htmlExportOpen, setHtmlExportOpen] = useState(false);
  const [registrationModalOpen, setRegistrationModalOpen] = useState(false);
  const [adminModalOpen, setAdminModalOpen] = useState(false);

  const { trackClick } = useSiteSettings();

  const openRegistration = () => {
    trackClick('click_whatsapp_group');
    setRegistrationModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-[#0f1b33]">
      <a
        href="#contenu-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#C6A45C] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#0B1F4B]"
      >
        Aller au contenu principal
      </a>

      <Header
        onOpenRegistration={openRegistration}
        onOpenAdmin={() => setAdminModalOpen(true)}
      />

      <main id="contenu-principal">
        <Hero onOpenRegistration={openRegistration} />
        <OverviewSections />
        <ProgrammeSection />
        <ToolsSection />
        <AndroidSection />
        <OutcomesAndModalities />
        <PricingSection />
        <RegistrationSection onOpenRegistration={openRegistration} />
        <FaqSection />
      </main>

      <Footer
        onOpenLegal={(doc) => setActiveLegalDoc(doc)}
        onOpenHtmlExport={() => setHtmlExportOpen(true)}
        onOpenRegistration={openRegistration}
      />

      <LegalModal
        activeDoc={activeLegalDoc}
        onClose={() => setActiveLegalDoc(null)}
      />

      <HtmlExportModal
        open={htmlExportOpen}
        onClose={() => setHtmlExportOpen(false)}
      />

      <WhatsAppRegistrationModal
        open={registrationModalOpen}
        onClose={() => setRegistrationModalOpen(false)}
      />

      <AdminModal
        open={adminModalOpen}
        onClose={() => setAdminModalOpen(false)}
      />

      <MobileStickyBar onOpenRegistration={openRegistration} />
    </div>
  );
}

export default function App() {
  return (
    <SiteSettingsProvider>
      <AppShell />
    </SiteSettingsProvider>
  );
}
