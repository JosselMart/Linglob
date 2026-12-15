'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  signInWithEmailAndPassword,
  signInWithPopup,
  sendPasswordResetEmail,
} from 'firebase/auth';
import { Loader2, Eye, EyeOff } from 'lucide-react';
import { auth, googleProvider } from '@/lib/firebase';
import { syncUserProfile } from '@/lib/userProfile';
import { useAuth } from '@/context/AuthContext';
import { AuthShell } from '@/components/AuthShell';

export default function LoginPage() {
  const router = useRouter();
  const { firebaseUser, loading, locale, refreshProfile } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);

  // Si el usuario ya tiene sesión iniciada, lo enviamos directo al panel principal
  useEffect(() => {
    if (!loading && firebaseUser) {
      router.replace('/');
    }
  }, [loading, firebaseUser, router]);

  // Traduce códigos técnicos de Firebase a mensajes claros para el usuario
  const mapAuthError = (code?: string): string => {
    if (
      code === 'auth/invalid-credential' ||
      code === 'auth/wrong-password' ||
      code === 'auth/user-not-found'
    ) {
      return locale === 'es'
        ? 'Correo o contraseña incorrectos.'
        : 'Incorrect email or password.';
    }
    if (code === 'auth/invalid-email') {
      return locale === 'es'
        ? 'Ingresa un correo electrónico válido.'
        : 'Please enter a valid email address.';
    }
    if (code === 'auth/popup-closed-by-user') {
      return locale === 'es'
        ? 'Cerraste la ventana de Google antes de terminar.'
        : 'Google sign-in window was closed before completing.';
    }
    if (code === 'auth/too-many-requests') {
      return locale === 'es'
        ? 'Demasiados intentos. Espera unos minutos e intenta de nuevo.'
        : 'Too many attempts. Please wait a few minutes and try again.';
    }
    return locale === 'es'
      ? 'No se pudo iniciar sesión. Verifica tus datos e intenta nuevamente.'
      : 'Could not sign in. Please check your details and try again.';
  };

  // Inicio de sesión con correo y contraseña
  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setInfoMessage(null);
    setSubmitting(true);

    try {
      const credential = await signInWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );
      await syncUserProfile(credential.user);
      await refreshProfile();
      router.replace('/');
    } catch (error: unknown) {
      const firebaseError = error as { code?: string };
      setErrorMessage(mapAuthError(firebaseError.code));
    } finally {
      setSubmitting(false);
    }
  };

  // Inicio de sesión con Google
  const handleGoogleLogin = async () => {
    setErrorMessage(null);
    setInfoMessage(null);
    setGoogleLoading(true);

    try {
      const credential = await signInWithPopup(auth, googleProvider);
      await syncUserProfile(credential.user, { preferredLanguage: locale });
      await refreshProfile();
      router.replace('/');
    } catch (error: unknown) {
      const firebaseError = error as { code?: string };
      setErrorMessage(mapAuthError(firebaseError.code));
    } finally {
      setGoogleLoading(false);
    }
  };

  // Recuperación de contraseña real con Firebase Auth
  const handleForgotPassword = async () => {
    setErrorMessage(null);
    setInfoMessage(null);

    if (!email.trim()) {
      setErrorMessage(
        locale === 'es'
          ? 'Escribe primero tu correo electrónico arriba para enviarte el enlace de recuperación.'
          : 'Enter your email address above first so we can send a reset link.'
      );
      return;
    }

    try {
      await sendPasswordResetEmail(auth, email.trim());
      setInfoMessage(
        locale === 'es'
          ? 'Listo. Te enviamos un correo para restablecer tu contraseña (revisa también Spam).'
          : 'Done. We sent a password reset link to your email.'
      );
    } catch (error: unknown) {
      const firebaseError = error as { code?: string };
      setErrorMessage(mapAuthError(firebaseError.code));
    }
  };

  const isEs = locale === 'es';

  return (
    <AuthShell>
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          {isEs ? 'Iniciar sesión' : 'Sign in'}
        </h1>
        <p className="mt-1.5 text-[15px] text-slate-600">
          {isEs
            ? 'Ingresa tus credenciales para continuar con tu aprendizaje.'
            : 'Enter your credentials to continue your learning.'}
        </p>
      </div>

      {/* Mensajes de error o confirmación */}
      {errorMessage && (
        <div className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {errorMessage}
        </div>
      )}
      {infoMessage && (
        <div className="mb-5 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
          {infoMessage}
        </div>
      )}

      <form onSubmit={handleEmailLogin} className="space-y-4">
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-semibold text-slate-800 mb-1.5"
          >
            {isEs ? 'Correo electrónico' : 'Email'}
          </label>
          <input
            id="email"
            type="email"
            required
            autoComplete="email"
            placeholder="nombre@correo.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
          />
        </div>

        <div>
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <label
              htmlFor="password"
              className="block text-sm font-semibold text-slate-800"
            >
              {isEs ? 'Contraseña' : 'Password'}
            </label>
            <button
              type="button"
              onClick={handleForgotPassword}
              className="text-sm font-medium text-[#1D4ED8] hover:text-blue-800 underline underline-offset-4 cursor-pointer"
            >
              {isEs ? '¿Olvidaste tu contraseña?' : 'Forgot password?'}
            </button>
          </div>
          <div className="relative">
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              required
              autoComplete="current-password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white pl-3.5 pr-11 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={
                showPassword
                  ? isEs
                    ? 'Ocultar contraseña'
                    : 'Hide password'
                  : isEs
                    ? 'Mostrar contraseña'
                    : 'Show password'
              }
              className="absolute inset-y-0 right-0 flex items-center px-3 text-slate-500 hover:text-slate-800 cursor-pointer"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={submitting || googleLoading}
          className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#0F172A] py-3 text-base font-semibold text-white hover:bg-slate-800 disabled:opacity-60 transition cursor-pointer"
        >
          {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
          {isEs ? 'Iniciar sesión' : 'Sign in'}
        </button>
      </form>

      {/* Separador */}
      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t border-slate-200" />
        </div>
        <div className="relative flex justify-center text-xs font-medium uppercase tracking-wider">
          <span className="bg-white px-3 text-slate-500">
            {isEs ? 'O continuar con' : 'Or continue with'}
          </span>
        </div>
      </div>

      {/* Botón oficial de Google */}
      <button
        type="button"
        onClick={handleGoogleLogin}
        disabled={submitting || googleLoading}
        className="w-full inline-flex items-center justify-center gap-2.5 rounded-lg border border-slate-300 bg-white py-3 text-[15px] font-semibold text-slate-800 hover:bg-slate-50 disabled:opacity-60 transition cursor-pointer"
      >
        {googleLoading ? (
          <Loader2 className="h-4 w-4 animate-spin text-slate-500" />
        ) : (
          <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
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
        {isEs ? 'Iniciar sesión con Google' : 'Sign in with Google'}
      </button>

      <p className="mt-6 text-center text-[15px] text-slate-600">
        {isEs ? '¿No tienes una cuenta? ' : "Don't have an account? "}
        <Link
          href="/register"
          className="font-semibold text-[#1D4ED8] hover:text-blue-800 underline underline-offset-4"
        >
          {isEs ? 'Regístrate aquí' : 'Sign up'}
        </Link>
      </p>
    </AuthShell>
  );
}