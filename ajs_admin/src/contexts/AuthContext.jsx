import React, { createContext, useContext, useState, useEffect } from 'react';
import { auth } from '../firebase';
import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth';

const AuthContext = createContext(null);

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

function isExposantAccount(firebaseUser) {
  return Boolean(firebaseUser?.email && firebaseUser.email.toLowerCase().endsWith('@exposant.ajs.local'));
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (isExposantAccount(currentUser)) {
        await signOut(auth).catch(() => {});
        setUser(null);
        setLoading(false);
        return;
      }
      setUser(currentUser);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const login = async (email, password) => {
    if (String(email || '').trim().toLowerCase().endsWith('@exposant.ajs.local')) {
      throw new Error("Accès refusé : ce compte est réservé à l'espace exposant.");
    }
    const cred = await signInWithEmailAndPassword(auth, email, password);
    if (isExposantAccount(cred.user)) {
      await signOut(auth).catch(() => {});
      throw new Error("Accès refusé : ce compte est réservé à l'espace exposant.");
    }
    return cred;
  };

  const logout = async () => {
    return signOut(auth);
  };

  const value = { user, loading, login, logout };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
