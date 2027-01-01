import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  DEFAULT_SITE_SETTINGS,
  fetchSiteSettings,
  recordVisitOnce,
  trackClickEvent,
  type ClickEventKey,
  type SiteSettings,
} from '../firebase/analyticsAndSettings';
import {
  ADMIN_EMAIL,
  auth,
  testFirestoreConnection,
} from '../firebase/config';
import { getWhatsAppGroupUrl, siteConfig } from '../config/siteConfig';

interface SiteSettingsContextValue {
  settings: SiteSettings;
  promoActive: boolean;
  whatsappGroupUrl: string;
  chariowUrl: string;
  refreshSettings: () => Promise<void>;
  trackClick: (eventKey: ClickEventKey) => void;
  authUser: User | null;
  authReady: boolean;
  isAdminUser: boolean;
}

const SiteSettingsContext = createContext<SiteSettingsContextValue>({
  settings: DEFAULT_SITE_SETTINGS,
  promoActive: true,
  whatsappGroupUrl: getWhatsAppGroupUrl(),
  chariowUrl: siteConfig.chariowLinks.formule1,
  refreshSettings: async () => {},
  trackClick: () => {},
  authUser: null,
  authReady: false,
  isAdminUser: false,
});

export function SiteSettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);
  const [authUser, setAuthUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);

  const refreshSettings = useCallback(async () => {
    const loaded = await fetchSiteSettings();
    setSettings(loaded);
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setAuthUser(user);
      setAuthReady(true);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    let active = true;
    void (async () => {
      await testFirestoreConnection();
      if (!active) return;
      await refreshSettings();
      if (!active) return;
      await recordVisitOnce();
    })();
    return () => {
      active = false;
    };
  }, [refreshSettings]);

  const trackClick = useCallback((eventKey: ClickEventKey) => {
    trackClickEvent(eventKey);
  }, []);

  const whatsappGroupUrl =
    settings.whatsappGroupUrl.trim().length > 0 &&
    /^https:\/\/.+$/.test(settings.whatsappGroupUrl.trim())
      ? settings.whatsappGroupUrl.trim()
      : getWhatsAppGroupUrl();

  const chariowUrl =
    settings.chariowUrl.trim().length > 0 &&
    /^https:\/\/.+$/.test(settings.chariowUrl.trim())
      ? settings.chariowUrl.trim()
      : siteConfig.chariowLinks.formule1;

  const isAdminUser = Boolean(
    authUser &&
      authUser.emailVerified &&
      authUser.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase()
  );

  return (
    <SiteSettingsContext.Provider
      value={{
        settings,
        promoActive: settings.promoActive,
        whatsappGroupUrl,
        chariowUrl,
        refreshSettings,
        trackClick,
        authUser,
        authReady,
        isAdminUser,
      }}
    >
      {children}
    </SiteSettingsContext.Provider>
  );
}

export function useSiteSettings(): SiteSettingsContextValue {
  return useContext(SiteSettingsContext);
}
