import { createContext, useState } from 'react';
import { MOCK_USERS } from '../data/mockUsers';
import { storageService } from '../services/storageService';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() =>
    storageService.get(storageService.KEYS.USER, MOCK_USERS[0])
  );

  const loginAs = (role) => {
    const found = MOCK_USERS.find((u) => u.role === role) || MOCK_USERS[0];
    setUser(found);
    storageService.set(storageService.KEYS.USER, found);
    return found;
  };

  const logout = () => {
    setUser(null);
    storageService.remove(storageService.KEYS.USER);
  };

  const isAdmin = user?.role === 'admin';

  return (
    <AuthContext.Provider value={{ user, isAdmin, loginAs, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
