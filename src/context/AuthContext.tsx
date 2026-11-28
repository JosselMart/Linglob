'use client';

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { onAuthStateChanged, signOut, User } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { syncUserProfile, updateUserLocale } from '@/lib/userProfile';
import { SupportedLocale, UserProfile } from '@/types/linglob';

interface AuthContextValue {
  firebaseUser: User | null;
  profile: UserProfile | null;
  loading: boolean;
  locale: SupportedLocale;
  changeLocale: (nextLocale: SupportedLocale) => Promise<void>;
  refreshProfile: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [locale, setLocale] = useState<SupportedLocale>('es');

  // Carga o refresca el perfil desde Firestore cuando hay sesión activa
  const loadProfile = useCallback(async (user: User) => {
    try {
      const synced = await syncUserProfile(user);
      setProfile(synced);
      setLocale(synced.preferredLanguage);
    } catch (error) {
      console.error('Error al sincronizar perfil en Firestore:', error);
    }
  }, []);

  // Escucha en tiempo real si el usuario inicia o cierra sesión en Firebase Auth
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setFirebaseUser(user);

      if (user) {
        await loadProfile(user);
      } else {
        setProfile(null);
      }

      setLoading(false);
    });

    // Limpia la suscripción cuando se desmonta la aplicación
    return () => unsubscribe();
  }, [loadProfile]);

  const refreshProfile = useCallback(async () => {
    if (firebaseUser) {
      await loadProfile(firebaseUser);
    }
  }, [firebaseUser, loadProfile]);

  const changeLocale = useCallback(
    async (nextLocale: SupportedLocale) => {
      setLocale(nextLocale);
      if (firebaseUser) {
        await updateUserLocale(firebaseUser.uid, nextLocale);
        setProfile((prev) =>
          prev ? { ...prev, preferredLanguage: nextLocale } : prev
        );
      }
    },
    [firebaseUser]
  );

  const logout = useCallback(async () => {
    await signOut(auth);
    setProfile(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        firebaseUser,
        profile,
        loading,
        locale,
        changeLocale,
        refreshProfile,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe usarse dentro de un AuthProvider');
  }
  return context;
}