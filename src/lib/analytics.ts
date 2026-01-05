// Mixpanel Analytics

const MIXPANEL_TOKEN = process.env.NEXT_PUBLIC_MIXPANEL_TOKEN;

interface MixpanelInstance {
  track: (event: string, properties?: Record<string, unknown>) => void;
  identify: (userId: string) => void;
  people: {
    set: (properties: Record<string, unknown>) => void;
  };
  reset: () => void;
}

declare global {
  interface Window {
    mixpanel?: MixpanelInstance;
  }
}

export const analytics = {
  init() {
    if (typeof window === "undefined" || !MIXPANEL_TOKEN) return;

    // Mixpanel snippet would be loaded via script tag in layout
    // This is just the wrapper for the API
  },

  track(event: string, properties?: Record<string, unknown>) {
    if (typeof window === "undefined" || !window.mixpanel) return;

    window.mixpanel.track(event, {
      ...properties,
      timestamp: new Date().toISOString(),
    });
  },

  identify(userId: string) {
    if (typeof window === "undefined" || !window.mixpanel) return;

    window.mixpanel.identify(userId);
  },

  setUserProperties(properties: Record<string, unknown>) {
    if (typeof window === "undefined" || !window.mixpanel) return;

    window.mixpanel.people.set(properties);
  },

  reset() {
    if (typeof window === "undefined" || !window.mixpanel) return;

    window.mixpanel.reset();
  },
};

// Common events
export const EVENTS = {
  // Auth
  SIGNUP: "Signup",
  LOGIN: "Login",
  LOGOUT: "Logout",

  // Links
  LINK_CREATED: "Link Created",
  LINK_CLICKED: "Link Clicked",
  LINK_DELETED: "Link Deleted",
  LINK_COPIED: "Link Copied",

  // Billing
  UPGRADE_STARTED: "Upgrade Started",
  UPGRADE_COMPLETED: "Upgrade Completed",
  SUBSCRIPTION_CANCELLED: "Subscription Cancelled",

  // Features
  QR_DOWNLOADED: "QR Downloaded",
  UTM_SAVED: "UTM Saved",
} as const;
