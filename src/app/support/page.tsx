'use client';

import React, { useCallback, useEffect, useState } from 'react';
import {
  addDoc,
  collection,
  getDocs,
  query,
  where,
} from 'firebase/firestore';
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  LifeBuoy,
  Loader2,
  Send,
} from 'lucide-react';
import { db } from '@/lib/firebase';
import { useAuth } from '@/context/AuthContext';
import { DashboardShell } from '@/components/DashboardShell';

interface SupportTicket {
  id: string;
  userId: string;
  userEmail: string;
  userName: string;
  category: string;
  subject: string;
  message: string;
  status: 'open' | 'resolved';
  createdAt: string;
}

const FAQS = [
  {
    q: {
      es: '¿Cómo se evalúan las lecciones y se desbloquea el siguiente tema?',
      en: 'How are lessons graded and how do I unlock the next topic?',
    },
    a: {
      es: 'Cada lección incluye 5 ejercicios interactivos variados. Para aprobar la lección y desbloquear la siguiente necesitas obtener al menos un 70% de aciertos. Todos tus intentos y tu mejor calificación quedan guardados automáticamente.',
      en: 'Each lesson includes 5 varied interactive exercises. You need at least 70% to pass a lesson and unlock the next one. All your attempts and your best score are saved automatically.',
    },
  },
  {
    q: {
      es: '¿Cómo funciona la racha diaria de estudio?',
      en: 'How does the daily study streak work?',
    },
    a: {
      es: 'Cada vez que apruebas una lección nueva en un día calendario distinto, tu racha suma 1 día automáticamente usando tu hora local. Si pasas más de un día sin aprobar una lección, la racha vuelve a empezar en 1 al retomar.',
      en: 'Every time you pass a new lesson on a different calendar day, your streak increases by 1 automatically using your local timezone. If you skip more than one day, it resets to 1 when you return.',
    },
  },
  {
    q: {
      es: '¿Dónde se guarda mi expediente académico y calificaciones?',
      en: 'Where are my academic record and grades stored?',
    },
    a: {
      es: 'Tu avance, promedio por curso, intentos por lección y fechas de aprobación se almacenan en tiempo real en Cloud Firestore dentro de tu cuenta. Puedes consultar el detalle completo en Inicio y en Mi Expediente.',
      en: 'Your progress, course averages, lesson attempts, and pass dates are stored in real time in Cloud Firestore under your account. You can review the full breakdown on Dashboard and My Record.',
    },
  },
  {
    q: {
      es: '¿Cómo cambio el idioma de toda la plataforma?',
      en: 'How do I change the language across the whole platform?',
    },
    a: {
      es: 'Usa el selector rápido ES | EN ubicado en la barra superior derecha, o cámbialo directamente desde la pantalla de Configuración.',
      en: 'Use the quick ES | EN switch in the top-right navigation bar, or update it anytime inside Settings.',
    },
  },
];

const COPY = {
  es: {
    title: 'Centro de Soporte',
    subtitle:
      'Resuelve dudas frecuentes o envíanos un ticket directo si encuentras algún problema técnico.',
    faqTitle: 'Preguntas Frecuentes',
    formTitle: 'Enviar Ticket de Soporte',
    categoryLabel: 'Categoría',
    categories: {
      general: 'Duda general',
      courses: 'Cursos, lecciones y progreso',
      ai: 'Práctica Oral o Evaluación Escrita',
      account: 'Cuenta e inicio de sesión',
    },
    subjectLabel: 'Asunto',
    subjectPlaceholder: 'Ej. No se reproduce el audio en un ejercicio de escucha',
    messageLabel: 'Describe tu consulta',
    messagePlaceholder:
      'Cuéntanos qué ocurrió o cómo podemos ayudarte...',
    submitBtn: 'Enviar Ticket',
    sendingBtn: 'Enviando...',
    successMsg: '¡Ticket enviado correctamente! Quedó guardado en tu historial.',
    myTicketsTitle: 'Mis Tickets Recientes',
    noTickets: 'Aún no has enviado ningún ticket de soporte.',
    statusOpen: 'Recibido',
    statusResolved: 'Resuelto',
  },
  en: {
    title: 'Support Center',
    subtitle:
      'Browse common questions or send us a direct support ticket if you run into a technical issue.',
    faqTitle: 'Frequently Asked Questions',
    formTitle: 'Submit a Support Ticket',
    categoryLabel: 'Category',
    categories: {
      general: 'General question',
      courses: 'Courses, lessons & progress',
      ai: 'Oral Practice or Written Evaluation',
      account: 'Account & sign in',
    },
    subjectLabel: 'Subject',
    subjectPlaceholder: 'E.g. Audio playback issue in a listening exercise',
    messageLabel: 'Describe your request',
    messagePlaceholder: 'Tell us what happened or how we can help...',
    submitBtn: 'Send Ticket',
    sendingBtn: 'Sending...',
    successMsg: 'Ticket submitted! It is now saved in your support history.',
    myTicketsTitle: 'My Recent Tickets',
    noTickets: 'You have not submitted any support tickets yet.',
    statusOpen: 'Received',
    statusResolved: 'Resolved',
  },
};

export default function SupportPage() {
  const { firebaseUser, profile, locale } = useAuth();
  const t = COPY[locale];

  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [category, setCategory] = useState('general');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [tickets, setTickets] = useState<SupportTicket[]>([]);
  const [loadingTickets, setLoadingTickets] = useState(true);

  const fetchMyTickets = useCallback(async () => {
    if (!firebaseUser) return;
    setLoadingTickets(true);
    try {
      const q = query(
        collection(db, 'support_tickets'),
        where('userId', '==', firebaseUser.uid)
      );
      const snap = await getDocs(q);
      const list: SupportTicket[] = snap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<SupportTicket, 'id'>),
      }));
      list.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
      setTickets(list);
    } catch (err) {
      console.error('Error cargando tickets:', err);
    } finally {
      setLoadingTickets(false);
    }
  }, [firebaseUser]);

  useEffect(() => {
    fetchMyTickets();
  }, [fetchMyTickets]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!firebaseUser) return;

    setErrorMsg(null);
    setSuccessMsg(null);
    setSubmitting(true);

    try {
      const payload = {
        userId: firebaseUser.uid,
        userEmail: profile?.email || firebaseUser.email || '',
        userName: profile?.nickname || firebaseUser.displayName || 'Estudiante',
        category,
        subject: subject.trim(),
        message: message.trim(),
        status: 'open' as const,
        createdAt: new Date().toISOString(),
      };

      await addDoc(collection(db, 'support_tickets'), payload);
      setSubject('');
      setMessage('');
      setSuccessMsg(t.successMsg);
      await fetchMyTickets();
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : 'No se pudo enviar el ticket.';
      setErrorMsg(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <DashboardShell>
      <div className="space-y-6">
        <div className="flex items-start gap-3.5">
          <div className="w-12 h-12 rounded-xl bg-[#0F172A] text-white flex items-center justify-center shrink-0">
            <LifeBuoy className="w-6 h-6" />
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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          {/* Preguntas Frecuentes */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-xs space-y-4">
            <h2 className="text-xl font-bold text-slate-900">{t.faqTitle}</h2>
            <div className="space-y-3">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={idx}
                    className="rounded-xl border border-slate-200 overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between gap-3 px-4 py-3.5 text-left text-[15px] font-semibold text-slate-900 hover:bg-slate-50 transition cursor-pointer"
                    >
                      <span>{faq.q[locale]}</span>
                      {isOpen ? (
                        <ChevronUp className="w-5 h-5 text-slate-500 shrink-0" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-slate-500 shrink-0" />
                      )}
                    </button>
                    {isOpen && (
                      <div className="px-4 pb-4 text-[15px] text-slate-700 leading-relaxed border-t border-slate-200 pt-3 bg-slate-50">
                        {faq.a[locale]}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Formulario + Historial */}
          <div className="space-y-6">
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-xs space-y-4"
            >
              <h2 className="text-xl font-bold text-slate-900">
                {t.formTitle}
              </h2>

              <div className="space-y-1.5">
                <label
                  htmlFor="support-category"
                  className="block text-sm font-semibold text-slate-800"
                >
                  {t.categoryLabel}
                </label>
                <select
                  id="support-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
                >
                  <option value="general">{t.categories.general}</option>
                  <option value="courses">{t.categories.courses}</option>
                  <option value="ai">{t.categories.ai}</option>
                  <option value="account">{t.categories.account}</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="support-subject"
                  className="block text-sm font-semibold text-slate-800"
                >
                  {t.subjectLabel}
                </label>
                <input
                  id="support-subject"
                  type="text"
                  required
                  minLength={4}
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder={t.subjectPlaceholder}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="support-message"
                  className="block text-sm font-semibold text-slate-800"
                >
                  {t.messageLabel}
                </label>
                <textarea
                  id="support-message"
                  rows={4}
                  required
                  minLength={10}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.messagePlaceholder}
                  className="w-full rounded-lg border border-slate-300 bg-white p-3.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
                />
              </div>

              {errorMsg && (
                <div className="px-4 py-3 rounded-lg bg-red-50 border border-red-200 text-sm font-medium text-red-700 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {successMsg && (
                <div className="px-4 py-3 rounded-lg bg-emerald-50 border border-emerald-200 text-sm font-medium text-emerald-700 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{successMsg}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting || !subject.trim() || !message.trim()}
                className="w-full rounded-lg bg-[#0F172A] hover:bg-slate-800 disabled:opacity-50 text-white font-semibold py-3 px-4 text-base inline-flex items-center justify-center gap-2 transition cursor-pointer"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>{t.sendingBtn}</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>{t.submitBtn}</span>
                  </>
                )}
              </button>
            </form>

            {/* Historial de tickets */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-xs space-y-3.5">
              <h3 className="text-lg font-bold text-slate-900">
                {t.myTicketsTitle}
              </h3>

              {loadingTickets ? (
                <div className="flex items-center justify-center py-6">
                  <Loader2 className="w-5 h-5 animate-spin text-[#1D4ED8]" />
                </div>
              ) : tickets.length === 0 ? (
                <p className="text-[15px] text-slate-600 py-2">
                  {t.noTickets}
                </p>
              ) : (
                <div className="space-y-3">
                  {tickets.map((ticket) => (
                    <div
                      key={ticket.id}
                      className="rounded-xl border border-slate-200 p-4 space-y-1.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-[15px] text-slate-900">
                          {ticket.subject}
                        </span>
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-blue-50 text-[#1D4ED8] text-xs font-semibold shrink-0">
                          <Clock className="w-3.5 h-3.5" />
                          <span>
                            {ticket.status === 'resolved'
                              ? t.statusResolved
                              : t.statusOpen}
                          </span>
                        </span>
                      </div>
                      <p className="text-sm text-slate-600 line-clamp-2">
                        {ticket.message}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}