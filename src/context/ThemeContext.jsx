import { createContext, useEffect, useState } from 'react';
import { storageService } from '../services/storageService';

export const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() =>
    storageService.get(storageService.KEYS.THEME, 'light')
  );

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    storageService.set(storageService.KEYS.THEME, theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
