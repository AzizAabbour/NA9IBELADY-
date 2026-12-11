const KEYS = {
  REPORTS: 'na9ibelady_reports_v1',
  USER: 'na9ibelady_user_v1',
  THEME: 'na9ibelady_theme_v1',
};

export const storageService = {
  get(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return parsed ?? fallback;
    } catch {
      return fallback;
    }
  },

  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore quota or private-mode errors gracefully
    }
  },

  remove(key) {
    try {
      localStorage.removeItem(key);
    } catch {
      // Ignore
    }
  },

  KEYS,
};
