const STORAGE_KEY = 'subscription_tracker_data';
const THEME_KEY = 'subscription_tracker_theme';

export const storage = {
  getSubscriptions: () => {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error loading subscriptions:', error);
      return [];
    }
  },

  saveSubscriptions: (subscriptions) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(subscriptions));
      return true;
    } catch (error) {
      console.error('Error saving subscriptions:', error);
      return false;
    }
  },

  getTheme: () => {
    try {
      return localStorage.getItem(THEME_KEY) || 'light';
    } catch (error) {
      console.error('Error loading theme:', error);
      return 'light';
    }
  },

  saveTheme: (theme) => {
    try {
      localStorage.setItem(THEME_KEY, theme);
      return true;
    } catch (error) {
      console.error('Error saving theme:', error);
      return false;
    }
  },
};