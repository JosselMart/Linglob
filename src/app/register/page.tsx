'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  createUserWithEmailAndPassword,
  signInWithPopup,
  updateProfile,
} from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { Loader2 } from 'lucide-react';
import { auth, db, googleProvider } from '@/lib/firebase';
import { syncUserProfile } from '@/lib/userProfile';
import { useAuth } from '@/context/AuthContext';
import { AuthShell } from '@/components/AuthShell';

export default function RegisterPage() {
  const router = useRouter();
  const { firebaseUser, loading, locale, refreshProfile } = useAuth();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Si ya hay sesión iniciada, redirige al inicio
  useEffect(() => {
    if (!loading && firebaseUser) {
      router.replace('/');
    }
  }, [loading, firebaseUser, router]);

  const mapRegisterError = (code?: string): string => {
    if (code === 'auth/email-already-in-use') {
      return locale === 'es'
        ? 'Ese correo ya está registrado. Intenta iniciar sesión.'
        : 'This email is already registered. Try signing in.';
    }
    if (code === 'auth/weak-password') {
      return locale === 'es'
        ? 'La contraseña debe tener al menos 6 caracteres.'
        : 'Password must be at least 6 characters long.';
    }
    if (code === 'auth/invalid-email') {
      return locale === 'es'
        ? 'Ingresa un correo electrónico válido.'
        : 'Please enter a valid email address.';
    }
    if (code === 'auth/popup-closed-by-user') {
      return locale === 'es'
        ? 'Cerraste la ventana de Google antes de completar el registro.'
        : 'Google window was closed before completing registration.';
    }
    return locale === 'es'
      ? 'No se pudo crear la cuenta. Intenta nuevamente.'
      : 'Could not create account. Please try again.';
  };

  // Registro tradicional con Nombre + Correo + Contraseña
  const handleEmailRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const cleanName = fullName.trim();
    if (!cleanName) {
      setErrorMessage(
        locale === 'es'
          ? 'Por favor ingresa tu nombre completo.'
          : 'Please enter your full name.'
      );
      return;
    }

    setSubmitting(true);

    try {
      const credential = await createUserWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );

      // Guardamos el nombre tanto en Firebase Auth como en el documento de Firestore
      await updateProfile(credential.user, { displayName: cleanName });
      await syncUserProfile(credential.user, {
        nickname: cleanName,
        preferredLanguage: locale,
      });
      await setDoc(
        doc(db, 'users', credential.user.uid),
        { nickname: cleanName, preferredLanguage: locale },
        { merge: true }
      );

      await refreshProfile();
      router.replace('/');
    } catch (error: unknown) {
      const firebaseError = error as { code?: string };
      setErrorMessage(mapRegisterError(firebaseError.code));
    } finally {
      setSubmitting(false);
    }
  };

  // Registro rápido con Google
  const handleGoogleRegister = async () => {
    setErrorMessage(null);
    setGoogleLoading(true);

    try {
      const credential = await signInWithPopup(auth, googleProvider);
      await syncUserProfile(credential.user, { preferredLanguage: locale });
      await refreshProfile();
      router.replace('/');
    } catch (error: unknown) {
      const firebaseError = error as { code?: string };
      setErrorMessage(mapRegisterError(firebaseError.code));
    } finally {
      setGoogleLoading(false);
    }
  };

  const isEs = locale === 'es';

  return (
    <AuthShell>
      <div className="mb-5">
        <h1 className="text-[22px] font-bold tracking-tight text-slate-900">
          {isEs ? 'Crear Cuenta' : 'Create Account'}
        </h1>
        <p className="mt-1 text-xs text-slate-500">
          {isEs
            ? 'Ingresa tu información para crear una cuenta'
            : 'Enter your information to create an account'}
        </p>
      </div>

      {errorMessage && (
        <div className="mb-4 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
          {errorMessage}
        </div>
      )}

      <form onSubmit={handleEmailRegister} className="space-y-4">
        <div>
          <label
            htmlFor="fullName"
            className="block text-xs font-medium text-slate-700 mb-1.5"
          >
            {isEs ? 'Nombre completo' : 'Full name'}
          </label>
          <input
            id="fullName"
            type="text"
            required
            autoComplete="name"
            placeholder="Ej: Juan Pérez"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#6495ED] focus:outline-none focus:ring-2 focus:ring-[#6495ED]/20"
          />
        </div>

        <div>
          <label
            htmlFor="registerEmail"
            className="block text-xs font-medium text-slate-700 mb-1.5"
          >
            {isEs ? 'Correo electrónico' : 'Email'}
          </label>
          <input
            id="registerEmail"
            type="email"
            required
            autoComplete="email"
            placeholder="correo@ejemplo.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#6495ED] focus:outline-none focus:ring-2 focus:ring-[#6495ED]/20"
          />
        </div>

        <div>
          <label
            htmlFor="registerPassword"
            className="block text-xs font-medium text-slate-700 mb-1.5"
          >
            {isEs ? 'Contraseña' : 'Password'}
          </label>
          <input
            id="registerPassword"
            type="password"
            required
            minLength={6}
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#6495ED] focus:outline-none focus:ring-2 focus:ring-[#6495ED]/20"
          />
        </div>

        <button
          type="submit"
          disabled={submitting || googleLoading}
          className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-[#6495ED] py-2.5 text-sm font-medium text-white hover:bg-[#5282dc] disabled:opacity-60 transition cursor-pointer"
        >
          {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
          {isEs ? 'Crear una cuenta' : 'Create account'}
        </button>
      </form>

      {/* Separador */}
      <div className="relative my-5">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t border-slate-200" />
        </div>
        <div className="relative flex justify-center text-[10px] uppercase tracking-wider">
          <span className="bg-white px-2.5 text-slate-400">
            {isEs ? 'O continuar con' : 'Or continue with'}
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={handleGoogleRegister}
        disabled={submitting || googleLoading}
        className="w-full inline-flex items-center justify-center gap-2.5 rounded-md border border-slate-200 bg-white py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-50 disabled:opacity-60 transition cursor-pointer"
      >
        {googleLoading ? (
          <Loader2 className="h-4 w-4 animate-spin text-slate-500" />
        ) : (
          <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            />
          </svg>
        )}
        {isEs ? 'Registrarse con Google' : 'Sign up with Google'}
      </button>

      <p className="mt-5 text-center text-xs text-slate-600">
        {isEs ? '¿Ya tienes una cuenta? ' : 'Already have an account? '}
        <Link
          href="/login"
          className="underline font-medium text-slate-800 hover:text-[#6495ED]"
        >
          {isEs ? 'Inicia sesión' : 'Sign in'}
        </Link>
      </p>
    </AuthShell>
  );
}