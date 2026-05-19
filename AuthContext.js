import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

const ADMIN_CREDENTIALS = {
  username: 'admin',
  password: 'lumaux123'
};

export function AuthProvider({ children }) {
  const [isAdmin, setIsAdmin] = useState(() => {
    return localStorage.getItem('lumaux_admin') === 'true';
  });

  const [authError, setAuthError] = useState('');

  const adminLogin = (username, password) => {
    if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
      setIsAdmin(true);
      localStorage.setItem('lumaux_admin', 'true');
      setAuthError('');
      return true;
    } else {
      setAuthError('Invalid username or password');
      return false;
    }
  };

  const adminLogout = () => {
    setIsAdmin(false);
    localStorage.removeItem('lumaux_admin');
  };

  return (
    <AuthContext.Provider value={{ isAdmin, adminLogin, adminLogout, authError }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);