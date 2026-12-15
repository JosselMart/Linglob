'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  Loader2,
  MessageSquareText,
  RotateCcw,
  Send,
  X,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { AIChatMessage } from '@/types/linglob';

function buildGreeting(isEs: boolean): AIChatMessage {
  return {
    role: 'model',
    text: isEs
      ? '¡Hola! Soy el asistente académico de LinGlob. Puedes preguntarme dudas de inglés, francés o qué curso te conviene estudiar hoy.'
      : 'Hello! I am the LinGlob study assistant. Ask me about English, French, or which course fits your goals today.',
    timestamp: new Date().toISOString(),
  };
}

export function FloatingChatbot() {
  const { profile, locale } = useAuth();
  const isEs = locale === 'es';

  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [hasUserInteracted, setHasUserInteracted] = useState(false);
  const [messages, setMessages] = useState<AIChatMessage[]>([
    buildGreeting(isEs),
  ]);

  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!hasUserInteracted) {
      setMessages([buildGreeting(isEs)]);
    }
  }, [isEs, hasUserInteracted]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, open]);

  const handleReset = () => {
    setErrorMsg(null);
    setHasUserInteracted(false);
    setMessages([
      {
        role: 'model',
        text: isEs
          ? 'Sesión reiniciada. ¿En qué tema de inglés o francés te puedo apoyar?'
          : 'Session reset. Which English or French topic can I help you with?',
        timestamp: new Date().toISOString(),
      },
    ]);
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || sending) return;

    const userMsg: AIChatMessage = {
      role: 'user',
      text: trimmed,
      timestamp: new Date().toISOString(),
    };

    const nextHistory = [...messages, userMsg];
    setHasUserInteracted(true);
    setMessages(nextHistory);
    setInput('');
    setErrorMsg(null);
    setSending(true);

    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextHistory.map((m) => ({ role: m.role, text: m.text })),
          locale,
          studentName: profile?.nickname || 'Estudiante',
          enrolledCourseIds: profile?.courseIds || [],
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'No se pudo obtener respuesta.');
      }

      const aiMsg: AIChatMessage = {
        role: 'model',
        text: data.reply,
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, aiMsg]);
    } catch (error: unknown) {
      const msg =
        error instanceof Error
          ? error.message
          : isEs
          ? 'Error al conectar con el asistente.'
          : 'Failed to reach the assistant.';
      setErrorMsg(msg);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open && (
        <div className="mb-3 w-[350px] sm:w-[400px] rounded-2xl border border-slate-200 bg-white shadow-2xl overflow-hidden flex flex-col max-h-[540px]">
          {/* Cabecera sobria */}
          <div className="flex items-center justify-between bg-slate-900 px-5 py-4 text-white">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-blue-700 flex items-center justify-center shrink-0">
                <MessageSquareText className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-sm font-bold leading-tight">
                  {isEs ? 'Asistente Académico' : 'Study Assistant'}
                </p>
                <p className="text-xs text-slate-300 mt-0.5">
                  {isEs
                    ? 'Dudas de inglés, francés y cursos'
                    : 'English, French & course guidance'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleReset}
                title={isEs ? 'Reiniciar conversación' : 'Reset conversation'}
                className="rounded-lg p-2 text-slate-300 hover:bg-white/10 hover:text-white transition cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Cerrar asistente"
                className="rounded-lg p-2 text-slate-300 hover:bg-white/10 hover:text-white transition cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Historial de mensajes legible */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${
                  msg.role === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm sm:text-[15px] leading-relaxed whitespace-pre-line ${
                    msg.role === 'user'
                      ? 'bg-slate-900 text-white rounded-br-xs'
                      : 'bg-white border border-slate-200 text-slate-800 rounded-bl-xs'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {sending && (
              <div className="flex justify-start">
                <div className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-600">
                  <Loader2 className="h-4 w-4 animate-spin text-blue-700" />
                  <span>{isEs ? 'Redactando respuesta...' : 'Writing reply...'}</span>
                </div>
              </div>
            )}

            {errorMsg && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs sm:text-sm text-red-800">
                {errorMsg}
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          {/* Barra de escritura */}
          <form
            onSubmit={handleSend}
            className="border-t border-slate-200 bg-white p-3 flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                isEs ? 'Escribe tu duda aquí...' : 'Type your question...'
              }
              className="flex-1 rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
            />
            <button
              type="submit"
              disabled={sending || !input.trim()}
              className="rounded-xl bg-blue-700 p-2.5 text-white hover:bg-blue-800 disabled:opacity-50 transition cursor-pointer"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}

      {/* Botón sobrio flotante abajo a la derecha */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={isEs ? 'Abrir asistente académico' : 'Open study assistant'}
        className="ml-auto inline-flex items-center gap-2.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white px-4 py-3 shadow-lg transition cursor-pointer"
      >
        {open ? (
          <X className="h-5 w-5" />
        ) : (
          <MessageSquareText className="h-5 w-5 text-blue-300" />
        )}
        <span className="hidden sm:inline text-sm font-semibold">
          {open
            ? isEs
              ? 'Cerrar'
              : 'Close'
            : isEs
            ? 'Asistente'
            : 'Assistant'}
        </span>
      </button>
    </div>
  );
}