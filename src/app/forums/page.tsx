'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Languages,
  Globe,
  ArrowRight,
  Plus,
  X,
  Loader2,
  MessageSquare,
} from 'lucide-react';
import { DashboardShell } from '@/components/DashboardShell';
import { useAuth } from '@/context/AuthContext';
import { createForum, getForums } from '@/lib/forumService';
import { CourseLanguage, ForumTopic } from '@/types/linglob';

export default function ForumsPage() {
  const { firebaseUser, locale } = useAuth();

  const [forums, setForums] = useState<ForumTopic[]>([]);
  const [loadingForums, setLoadingForums] = useState(true);
  const [languageFilter, setLanguageFilter] = useState<'all' | CourseLanguage>('all');

  // Estados del modal para crear un nuevo foro
  const [modalOpen, setModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [newLanguage, setNewLanguage] = useState<CourseLanguage>('english');
  const [creating, setCreating] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function load() {
      if (!firebaseUser) return;
      try {
        const list = await getForums(firebaseUser.uid);
        if (active) setForums(list);
      } catch (error) {
        console.error('Error al cargar los foros:', error);
      } finally {
        if (active) setLoadingForums(false);
      }
    }

    load();
    return () => {
      active = false;
    };
  }, [firebaseUser]);

  const isEs = locale === 'es';

  const handleCreateForum = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!firebaseUser) return;

    if (!newTitle.trim() || !newDescription.trim()) {
      setErrorMessage(
        isEs
          ? 'Completa el título y la descripción del foro.'
          : 'Please fill in both the forum title and description.'
      );
      return;
    }

    setCreating(true);
    setErrorMessage(null);

    try {
      const created = await createForum({
        title: newTitle,
        description: newDescription,
        language: newLanguage,
        createdByUid: firebaseUser.uid,
      });
      setForums((prev) => [created, ...prev]);
      setNewTitle('');
      setNewDescription('');
      setNewLanguage('english');
      setModalOpen(false);
    } catch (error) {
      console.error('Error al crear foro:', error);
      setErrorMessage(
        isEs
          ? 'No se pudo crear el foro. Verifica tus permisos en Firestore.'
          : 'Could not create the forum. Check your Firestore permissions.'
      );
    } finally {
      setCreating(false);
    }
  };

  const visibleForums = forums.filter((f) =>
    languageFilter === 'all' ? true : f.language === languageFilter
  );

  const formatDate = (isoString: string | null) => {
    if (!isoString) return '';
    return new Date(isoString).toLocaleDateString(isEs ? 'es-MX' : 'en-US');
  };

  return (
    <DashboardShell>
      {/* Encabezado + Botón Nuevo Foro */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            {isEs ? 'Foros de la Comunidad' : 'Community Forums'}
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            {isEs
              ? 'Conéctate con estudiantes y profesores de todo el mundo.'
              : 'Connect with students and teachers from around the world.'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setErrorMessage(null);
            setModalOpen(true);
          }}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#6495ED] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#5282dc] transition cursor-pointer shrink-0"
        >
          <Plus className="h-4 w-4" />
          <span>{isEs ? 'Nuevo Foro' : 'New Forum'}</span>
        </button>
      </div>

      {/* Filtro rápido por idioma */}
      <div className="flex items-center gap-2 mb-5">
        {(['all', 'english', 'french'] as const).map((lang) => (
          <button
            key={lang}
            type="button"
            onClick={() => setLanguageFilter(lang)}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition cursor-pointer ${
              languageFilter === lang
                ? 'bg-[#6495ED] text-white'
                : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            {lang === 'all'
              ? isEs
                ? 'Todos'
                : 'All'
              : lang === 'english'
              ? isEs
                ? 'Inglés'
                : 'English'
              : isEs
              ? 'Francés'
              : 'French'}
          </button>
        ))}
      </div>

      {/* Lista de foros (fiel a tu captura) */}
      {loadingForums ? (
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
          <Loader2 className="h-5 w-5 animate-spin text-[#6495ED] mx-auto mb-2" />
          {isEs ? 'Cargando foros...' : 'Loading forums...'}
        </div>
      ) : visibleForums.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
          <MessageSquare className="h-8 w-8 text-slate-300 mx-auto mb-2" />
          <p className="text-sm text-slate-500">
            {isEs
              ? 'Aún no hay foros en esta categoría. ¡Crea el primero!'
              : 'No forums in this category yet. Create the first one!'}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {visibleForums.map((forum) => {
            const Icon = forum.language === 'english' ? Languages : Globe;
            const authorInitial = forum.lastAuthorName
              ? forum.lastAuthorName.charAt(0).toUpperCase()
              : '';

            return (
              <div
                key={forum.id}
                className="rounded-xl border border-slate-200 bg-white p-6 shadow-[0_1px_3px_rgba(15,23,42,0.03)] hover:border-slate-300 transition"
              >
                <div className="flex items-start gap-4">
                  <div className="mt-0.5 text-[#6495ED] shrink-0">
                    <Icon className="h-7 w-7" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-lg font-bold text-slate-900">
                        {forum.title}
                      </h2>
                      <span className="rounded bg-blue-50 px-2 py-0.5 text-[10px] font-semibold uppercase text-[#6495ED]">
                        {forum.language === 'english' ? 'English' : 'Français'}
                      </span>
                    </div>

                    <p className="mt-1 text-xs text-slate-500 leading-relaxed">
                      {forum.description}
                    </p>

                    <p className="mt-4 text-xs text-slate-500">
                      {forum.postsCount}{' '}
                      {forum.postsCount === 1
                        ? isEs
                          ? 'publicación'
                          : 'post'
                        : isEs
                        ? 'publicaciones'
                        : 'posts'}
                    </p>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  {forum.postsCount > 0 && forum.lastAuthorName ? (
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-slate-100 text-[11px] font-semibold text-slate-700">
                        {authorInitial}
                      </span>
                      <span>
                        {isEs ? 'por' : 'by'} {forum.lastAuthorName} ·{' '}
                        {formatDate(forum.lastPostAt)}
                      </span>
                    </div>
                  ) : (
                    <span className="text-xs text-slate-400">
                      {isEs ? 'Aún no hay publicaciones' : 'No posts yet'}
                    </span>
                  )}

                  <Link
                    href={`/forums/${forum.id}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-800 hover:text-[#6495ED] transition"
                  >
                    <span>{isEs ? 'Ir al foro' : 'Go to forum'}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modal para crear un nuevo foro */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 px-4">
          <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-slate-900">
                {isEs ? 'Crear Nuevo Foro' : 'Create New Forum'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {errorMessage && (
              <div className="mb-3 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                {errorMessage}
              </div>
            )}

            <form onSubmit={handleCreateForum} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  {isEs ? 'Título del foro' : 'Forum title'}
                </label>
                <input
                  type="text"
                  required
                  placeholder={
                    isEs
                      ? 'Ej: Dudas de pronunciación en inglés'
                      : 'E.g., English pronunciation questions'
                  }
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-[#6495ED] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  {isEs ? 'Idioma principal' : 'Main language'}
                </label>
                <select
                  value={newLanguage}
                  onChange={(e) =>
                    setNewLanguage(e.target.value as CourseLanguage)
                  }
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 focus:border-[#6495ED] focus:outline-none"
                >
                  <option value="english">{isEs ? 'Inglés' : 'English'}</option>
                  <option value="french">{isEs ? 'Francés' : 'French'}</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  {isEs ? 'Descripción' : 'Description'}
                </label>
                <textarea
                  rows={3}
                  required
                  placeholder={
                    isEs
                      ? 'Explica brevemente de qué tratará este espacio...'
                      : 'Briefly describe what this space is about...'
                  }
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-[#6495ED] focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  {isEs ? 'Cancelar' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  disabled={creating}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#6495ED] px-4 py-2 text-xs font-semibold text-white hover:bg-[#5282dc] disabled:opacity-60 cursor-pointer"
                >
                  {creating && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                  {isEs ? 'Crear Foro' : 'Create Forum'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </DashboardShell>
  );
}