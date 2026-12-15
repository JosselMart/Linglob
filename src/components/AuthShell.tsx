'use client';

import React, { useState } from 'react';
import { Languages, ChevronDown, X } from 'lucide-react';
import { LinglobLogo } from '@/components/LinglobLogo';
import { useAuth } from '@/context/AuthContext';
import { SupportedLocale } from '@/types/linglob';

interface AuthShellProps {
  children: React.ReactNode;
}

export function AuthShell({ children }: AuthShellProps) {
  const { locale, changeLocale } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [legalModal, setLegalModal] = useState<'terms' | 'privacy' | null>(null);

  const handleSelectLocale = async (next: SupportedLocale) => {
    setMenuOpen(false);
    await changeLocale(next);
  };

  return (
    <div className="relative min-h-screen bg-[#F4F6F9] flex flex-col items-center justify-center px-4 py-12">
      {/* Selector de idioma arriba a la derecha */}
      <div className="absolute top-5 right-6">
        <div className="relative">
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 shadow-xs transition cursor-pointer"
          >
            <Languages className="h-4 w-4 text-blue-700" />
            <span>{locale === 'es' ? 'Español' : 'English'}</span>
            <ChevronDown className="h-4 w-4 text-slate-400" />
          </button>

          {menuOpen && (
            <div className="absolute right-0 mt-1.5 w-40 rounded-xl border border-slate-200 bg-white py-1.5 shadow-lg z-20">
              <button
                type="button"
                onClick={() => handleSelectLocale('es')}
                className={`w-full px-4 py-2 text-left text-sm hover:bg-slate-50 cursor-pointer ${
                  locale === 'es'
                    ? 'font-bold text-blue-700'
                    : 'text-slate-700'
                }`}
              >
                Español
              </button>
              <button
                type="button"
                onClick={() => handleSelectLocale('en')}
                className={`w-full px-4 py-2 text-left text-sm hover:bg-slate-50 cursor-pointer ${
                  locale === 'en'
                    ? 'font-bold text-blue-700'
                    : 'text-slate-700'
                }`}
              >
                English
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Logo y subtítulo institucional */}
      <div className="mb-7 text-center space-y-2">
        <LinglobLogo size="lg" />
        <p className="text-sm sm:text-base font-medium text-slate-600">
          {locale === 'es'
            ? 'Plataforma Académica de Inglés y Francés'
            : 'Academic Platform for English & French'}
        </p>
      </div>

      {/* Tarjeta principal amplia y legible */}
      <div className="w-full max-w-[420px] rounded-2xl border border-slate-200 bg-white p-7 sm:p-8 shadow-sm">
        {children}
      </div>

      {/* Aviso legal inferior */}
      <p className="mt-6 max-w-md text-center text-sm leading-relaxed text-slate-500">
        {locale === 'es'
          ? 'Al continuar, aceptas nuestros '
          : 'By continuing, you agree to our '}
        <button
          type="button"
          onClick={() => setLegalModal('terms')}
          className="underline font-medium text-slate-700 hover:text-slate-900 cursor-pointer"
        >
          {locale === 'es' ? 'Términos de Servicio' : 'Terms of Service'}
        </button>
        {' & '}
        <button
          type="button"
          onClick={() => setLegalModal('privacy')}
          className="underline font-medium text-slate-700 hover:text-slate-900 cursor-pointer"
        >
          {locale === 'es' ? 'Política de Privacidad' : 'Privacy Policy'}
        </button>
        .
      </p>

      {/* Modal informativo */}
      {legalModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 px-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl border border-slate-200">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-xl font-bold text-slate-900">
                {legalModal === 'terms'
                  ? locale === 'es'
                    ? 'Términos de Servicio'
                    : 'Terms of Service'
                  : locale === 'es'
                  ? 'Política de Privacidad'
                  : 'Privacy Policy'}
              </h2>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="text-base text-slate-600 leading-relaxed">
              {legalModal === 'terms'
                ? locale === 'es'
                  ? 'LinGlob es una plataforma educativa diseñada para el aprendizaje autónomo de inglés y francés. El uso de los cursos, práctica oral y foros comunitarios está orientado exclusivamente a fines formativos.'
                  : 'LinGlob is an educational platform designed for self-paced English and French learning. Courses, oral practice, and community forums are intended strictly for educational purposes.'
                : locale === 'es'
                ? 'Tus datos básicos (nombre, correo, calificaciones y progreso académico) se almacenan de forma segura en Google Firebase únicamente para personalizar tu aprendizaje y registrar tus avances.'
                : 'Your basic account details (name, email, grades, and learning progress) are securely stored in Google Firebase solely to personalize your study path and save course progress.'}
            </p>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 transition cursor-pointer"
              >
                {locale === 'es' ? 'Entendido' : 'Got it'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}