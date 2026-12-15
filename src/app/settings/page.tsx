'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { sendPasswordResetEmail } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import {
  AlertCircle,
  CheckCircle2,
  KeyRound,
  Loader2,
  LogOut,
  Mail,
  Save,
  Settings,
} from 'lucide-react';
import { auth, db } from '@/lib/firebase';
import { useAuth } from '@/context/AuthContext';
import { DashboardShell } from '@/components/DashboardShell';
import { SupportedLocale } from '@/types/linglob';

const COPY = {
  es: {
    title: 'Configuración',
    subtitle:
      'Administra tu nombre visible, el idioma predeterminado y la seguridad de tu cuenta.',
    accountTitle: 'Preferencias de Cuenta',
    nicknameLabel: 'Nombre o Apodo',
    nicknamePlaceholder: 'Tu nombre en LinGlob',
    emailLabel: 'Correo electrónico',
    languageLabel: 'Idioma de la plataforma',
    saveBtn: 'Guardar Cambios',
    savingBtn: 'Guardando...',
    savedSuccess: 'Tus cambios se guardaron en Firestore correctamente.',
    securityTitle: 'Seguridad y Sesión',
    providerLabel: 'Método de acceso',
    googleProvider: 'Cuenta de Google',
    emailProvider: 'Correo y contraseña',
    resetBtn: 'Enviar enlace para cambiar contraseña',
    resetSent:
      'Te enviamos un correo para restablecer tu contraseña. Revisa tu bandeja o spam.',
    googleResetNote:
      'Iniciaste sesión con Google, por lo que tu contraseña se administra desde tu cuenta de Google.',
    logoutBtn: 'Cerrar Sesión',
  },
  en: {
    title: 'Settings',
    subtitle:
      'Manage your display name, preferred platform language, and account security.',
    accountTitle: 'Account Preferences',
    nicknameLabel: 'Display Name / Nickname',
    nicknamePlaceholder: 'Your name on LinGlob',
    emailLabel: 'Email address',
    languageLabel: 'Platform language',
    saveBtn: 'Save Changes',
    savingBtn: 'Saving...',
    savedSuccess: 'Your preferences were saved to Firestore.',
    securityTitle: 'Security & Session',
    providerLabel: 'Sign-in method',
    googleProvider: 'Google Account',
    emailProvider: 'Email & Password',
    resetBtn: 'Send password reset email',
    resetSent:
      'A password reset link has been sent to your email inbox.',
    googleResetNote:
      'You signed in with Google, so your password is managed through your Google account.',
    logoutBtn: 'Sign Out',
  },
};

export default function SettingsPage() {
  const router = useRouter();
  const { firebaseUser, profile, locale, changeLocale, refreshProfile, logout } =
    useAuth();
  const t = COPY[locale];

  const [nickname, setNickname] = useState('');
  const [selectedLocale, setSelectedLocale] = useState<SupportedLocale>(locale);
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [sendingReset, setSendingReset] = useState(false);
  const [resetMessage, setResetMessage] = useState<string | null>(null);

  useEffect(() => {
    if (profile?.nickname) {
      setNickname(profile.nickname);
    } else if (firebaseUser?.displayName) {
      setNickname(firebaseUser.displayName);
    }
    setSelectedLocale(locale);
  }, [profile, firebaseUser, locale]);

  const isGoogleUser =
    firebaseUser?.providerData.some((p) => p.providerId === 'google.com') ??
    false;

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!firebaseUser) return;

    setErrorMsg(null);
    setSaveSuccess(null);
    setSaving(true);

    try {
      const cleanName = nickname.trim() || 'Estudiante';
      await setDoc(
        doc(db, 'users', firebaseUser.uid),
        {
          nickname: cleanName,
          preferredLanguage: selectedLocale,
          updatedAt: new Date().toISOString(),
        },
        { merge: true }
      );

      if (selectedLocale !== locale) {
        await changeLocale(selectedLocale);
      }
      await refreshProfile();
      setSaveSuccess(t.savedSuccess);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Error al guardar cambios.'
      );
    } finally {
      setSaving(false);
    }
  };

  const handlePasswordReset = async () => {
    const userEmail = firebaseUser?.email;
    if (!userEmail) return;

    setErrorMsg(null);
    setResetMessage(null);
    setSendingReset(true);

    try {
      await sendPasswordResetEmail(auth, userEmail);
      setResetMessage(t.resetSent);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'No se pudo enviar el correo de recuperación.'
      );
    } finally {
      setSendingReset(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    router.replace('/login');
  };

  return (
    <DashboardShell>
      <div className="max-w-3xl space-y-6">
        <div className="flex items-start gap-3.5">
          <div className="w-12 h-12 rounded-xl bg-[#0F172A] text-white flex items-center justify-center shrink-0">
            <Settings className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              {t.title}
            </h1>
            <p className="text-slate-600 mt-1 text-[15px] sm:text-base">
              {t.subtitle}
            </p>
          </div>
        </div>

        {/* Preferencias */}
        <form
          onSubmit={handleSave}
          className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-xs space-y-5"
        >
          <h2 className="text-xl font-bold text-slate-900">
            {t.accountTitle}
          </h2>

          <div className="space-y-1.5">
            <label
              htmlFor="settings-nickname"
              className="block text-sm font-semibold text-slate-800"
            >
              {t.nicknameLabel}
            </label>
            <input
              id="settings-nickname"
              type="text"
              required
              minLength={2}
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              placeholder={t.nicknamePlaceholder}
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-sm font-semibold text-slate-800">
              {t.emailLabel}
            </label>
            <div className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-base text-slate-600">
              <Mail className="w-4 h-4 shrink-0 text-slate-500" />
              <span className="truncate">
                {profile?.email || firebaseUser?.email}
              </span>
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="settings-locale"
              className="block text-sm font-semibold text-slate-800"
            >
              {t.languageLabel}
            </label>
            <select
              id="settings-locale"
              value={selectedLocale}
              onChange={(e) =>
                setSelectedLocale(e.target.value as SupportedLocale)
              }
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
            >
              <option value="es">Español</option>
              <option value="en">English</option>
            </select>
          </div>

          {errorMsg && (
            <div className="px-4 py-3 rounded-lg bg-red-50 border border-red-200 text-sm font-medium text-red-700 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {saveSuccess && (
            <div className="px-4 py-3 rounded-lg bg-emerald-50 border border-emerald-200 text-sm font-medium text-emerald-700 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{saveSuccess}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={saving}
            className="rounded-lg bg-[#0F172A] hover:bg-slate-800 disabled:opacity-50 text-white font-semibold py-2.5 px-5 text-[15px] inline-flex items-center gap-2 transition cursor-pointer"
          >
            {saving ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>{t.savingBtn}</span>
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                <span>{t.saveBtn}</span>
              </>
            )}
          </button>
        </form>

        {/* Seguridad */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-xs space-y-4">
          <h2 className="text-xl font-bold text-slate-900">
            {t.securityTitle}
          </h2>

          <p className="text-[15px] text-slate-700">
            {t.providerLabel}:{' '}
            <span className="font-semibold text-slate-900">
              {isGoogleUser ? t.googleProvider : t.emailProvider}
            </span>
          </p>

          {isGoogleUser ? (
            <p className="text-[15px] text-slate-600 bg-slate-50 border border-slate-200 rounded-lg p-3.5 leading-relaxed">
              {t.googleResetNote}
            </p>
          ) : (
            <div className="space-y-3">
              <button
                type="button"
                onClick={handlePasswordReset}
                disabled={sendingReset}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-[15px] font-semibold text-slate-800 hover:bg-slate-50 transition cursor-pointer"
              >
                {sendingReset ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <KeyRound className="w-4 h-4 text-[#1D4ED8]" />
                )}
                <span>{t.resetBtn}</span>
              </button>

              {resetMessage && (
                <p className="text-sm font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg p-3">
                  {resetMessage}
                </p>
              )}
            </div>
          )}

          <div className="pt-4 border-t border-slate-200">
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-[15px] font-semibold text-red-700 hover:bg-red-100 transition cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>{t.logoutBtn}</span>
            </button>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}