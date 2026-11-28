'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Bot, X, Send, Loader2, Trash2 } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { AIChatMessage } from '@/types/linglob';

export function FloatingChatbot() {
  const { profile, locale } = useAuth();
  const isEs = locale === 'es';

  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [messages, setMessages] = useState<AIChatMessage[]>([
    {
      role: 'model',
      text: isEs
        ? '¡Hola! Soy el asistente de LinGlob. Pregúntame dudas de inglés, francés o qué curso te conviene estudiar hoy.'
        : 'Hi! I am the LinGlob assistant. Ask me anything about English, French, or which course to take today.',
      timestamp: new Date().toISOString(),
    },
  ]);

  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, open]);

  const handleReset = () => {
    setErrorMsg(null);
    setMessages([
      {
        role: 'model',
        text: isEs
          ? 'Conversación reiniciada. ¿En qué tema de inglés o francés te ayudo?'
          : 'Conversation reset. What English or French topic can I help you with?',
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
        <div className="mb-3 w-[340px] sm:w-[370px] rounded-2xl border border-slate-200 bg-white shadow-2xl overflow-hidden flex flex-col max-h-[500px]">
          {/* Cabecera */}
          <div className="flex items-center justify-between bg-[#6495ED] px-4 py-3 text-white">
            <div className="flex items-center gap-2">
              <Bot className="h-5 w-5" />
              <div>
                <p className="text-xs font-bold leading-tight">
                  {isEs ? 'Asistente LinGlob' : 'LinGlob Assistant'}
                </p>
                <p className="text-[10px] text-blue-100">
                  {isEs ? 'Conectado a Gemini IA' : 'Powered by Gemini AI'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleReset}
                title={isEs ? 'Reiniciar chat' : 'Reset chat'}
                className="rounded-md p-1.5 hover:bg-white/15 transition cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-md p-1.5 hover:bg-white/15 transition cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Historial de mensajes */}
          <div className="flex-1 overflow-y-auto p-3.5 space-y-3 bg-slate-50/70">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${
                  msg.role === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-line ${
                    msg.role === 'user'
                      ? 'bg-[#6495ED] text-white'
                      : 'bg-white border border-slate-200 text-slate-800'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {sending && (
              <div className="flex justify-start">
                <div className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs text-slate-500">
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-[#6495ED]" />
                  <span>{isEs ? 'Pensando...' : 'Thinking...'}</span>
                </div>
              </div>
            )}

            {errorMsg && (
              <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-[11px] text-red-700">
                {errorMsg}
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          {/* Barra de escritura */}
          <form
            onSubmit={handleSend}
            className="border-t border-slate-200 bg-white p-2.5 flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                isEs ? 'Escribe tu duda aquí...' : 'Type your question...'
              }
              className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#6495ED] focus:outline-none"
            />
            <button
              type="submit"
              disabled={sending || !input.trim()}
              className="rounded-lg bg-[#6495ED] p-2 text-white hover:bg-[#5282dc] disabled:opacity-50 transition cursor-pointer"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}

      {/* Botón circular flotante abajo a la derecha (fiel a tus capturas) */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Abrir Asistente LinGlob"
        className="ml-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#6495ED] text-white shadow-lg hover:bg-[#5282dc] hover:scale-105 transition cursor-pointer"
      >
        {open ? <X className="h-5 w-5" /> : <Bot className="h-5 w-5" />}
      </button>
    </div>
  );
}