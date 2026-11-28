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
    <div className="relative min-h-screen bg-white flex flex-col items-center justify-center px-4 py-12">
      {/* Selector de idioma arriba a la derecha (fiel a tus capturas) */}
      <div className="absolute top-5 right-6">
        <div className="relative">
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-sm text-slate-600 hover:bg-slate-100 transition cursor-pointer"
          >
            <Languages className="h-4 w-4 text-slate-500" />
            <span>{locale === 'es' ? 'Español' : 'English'}</span>
            <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
          </button>

          {menuOpen && (
            <div className="absolute right-0 mt-1 w-36 rounded-lg border border-slate-200 bg-white py-1 shadow-md z-20">
              <button
                type="button"
                onClick={() => handleSelectLocale('es')}
                className={`w-full px-3 py-1.5 text-left text-sm hover:bg-slate-50 cursor-pointer ${
                  locale === 'es' ? 'font-semibold text-[#6495ED]' : 'text-slate-700'
                }`}
              >
                Español
              </button>
              <button
                type="button"
                onClick={() => handleSelectLocale('en')}
                className={`w-full px-3 py-1.5 text-left text-sm hover:bg-slate-50 cursor-pointer ${
                  locale === 'en' ? 'font-semibold text-[#6495ED]' : 'text-slate-700'
                }`}
              >
                English
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Logo centrado arriba de la tarjeta */}
      <div className="mb-6">
        <LinglobLogo size="lg" />
      </div>

      {/* Tarjeta principal (Login o Registro) */}
      <div className="w-full max-w-[380px] rounded-xl border border-slate-200 bg-white p-6 sm:p-7 shadow-[0_1px_4px_rgba(15,23,42,0.04)]">
        {children}
      </div>

      {/* Aviso legal inferior igual al de las capturas */}
      <p className="mt-6 max-w-sm text-center text-xs leading-relaxed text-slate-500">
        {locale === 'es' ? 'Al continuar, aceptas nuestros ' : 'By continuing, you agree to our '}
        <button
          type="button"
          onClick={() => setLegalModal('terms')}
          className="underline text-slate-600 hover:text-slate-900 cursor-pointer"
        >
          {locale === 'es' ? 'Términos de Servicio' : 'Terms of Service'}
        </button>
        {' & '}
        <button
          type="button"
          onClick={() => setLegalModal('privacy')}
          className="underline text-slate-600 hover:text-slate-900 cursor-pointer"
        >
          {locale === 'es' ? 'Política de Privacidad' : 'Privacy Policy'}
        </button>
        .
      </p>

      {/* Ventana modal informativa al hacer clic en Términos o Privacidad */}
      {legalModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 px-4">
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl border border-slate-200">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-semibold text-slate-900">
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
                className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              {legalModal === 'terms'
                ? locale === 'es'
                  ? 'LinGlob es una plataforma educativa diseñada para el aprendizaje autónomo de inglés y francés. El uso de los cursos, tutor IA y foros comunitarios está orientado exclusivamente a fines formativos.'
                  : 'LinGlob is an educational platform designed for self-paced English and French learning. Courses, AI tutoring, and community forums are intended strictly for educational purposes.'
                : locale === 'es'
                ? 'Tus datos básicos (nombre, correo y progreso académico) se almacenan de forma segura en Google Firebase únicamente para personalizar tu aprendizaje y guardar tus avances en los cursos.'
                : 'Your basic account details (name, email, and learning progress) are securely stored in Google Firebase solely to personalize your study path and save course progress.'}
            </p>
            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="rounded-md bg-[#6495ED] px-4 py-2 text-sm font-medium text-white hover:bg-[#5282dc] transition cursor-pointer"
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