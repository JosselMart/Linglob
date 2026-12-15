'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Globe,
  Languages,
  Loader2,
  MessageSquare,
  Plus,
  X,
} from 'lucide-react';
import { DashboardShell } from '@/components/DashboardShell';
import { useAuth } from '@/context/AuthContext';
import { createForum, getForums } from '@/lib/forumService';
import { CourseLanguage, ForumTopic } from '@/types/linglob';

export default function ForumsPage() {
  const { firebaseUser, locale } = useAuth();

  const [forums, setForums] = useState<ForumTopic[]>([]);
  const [loadingForums, setLoadingForums] = useState(true);
  const [languageFilter, setLanguageFilter] = useState<'all' | CourseLanguage>(
    'all'
  );

  // Modal para crear nuevo foro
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
      <div className="space-y-6">
        {/* Encabezado */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-6">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-700">
              {isEs ? 'Comunidad de Aprendizaje' : 'Learning Community'}
            </p>
            <h1 className="text-3xl font-bold text-slate-900 mt-1">
              {isEs ? 'Foros de Discusión' : 'Discussion Forums'}
            </h1>
            <p className="text-base text-slate-600 mt-1">
              {isEs
                ? 'Resuelve dudas, practica redacción y comparte recursos con otros estudiantes.'
                : 'Ask questions, practice writing, and share study resources with peers.'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setErrorMessage(null);
              setModalOpen(true);
            }}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 hover:bg-slate-800 px-5 py-3 text-sm sm:text-base font-semibold text-white transition cursor-pointer shrink-0"
          >
            <Plus className="h-4 w-4" />
            <span>{isEs ? 'Nuevo Foro' : 'New Forum'}</span>
          </button>
        </div>

        {/* Filtro rápido por idioma */}
        <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1">
          {(['all', 'english', 'french'] as const).map((lang) => (
            <button
              key={lang}
              type="button"
              onClick={() => setLanguageFilter(lang)}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition cursor-pointer ${
                languageFilter === lang
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:bg-slate-100'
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

        {/* Lista de foros */}
        {loadingForums ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center text-base text-slate-500">
            <Loader2 className="h-6 w-6 animate-spin text-blue-700 mx-auto mb-2" />
            {isEs ? 'Cargando foros...' : 'Loading forums...'}
          </div>
        ) : visibleForums.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center">
            <MessageSquare className="h-9 w-9 text-slate-300 mx-auto mb-2" />
            <p className="text-base text-slate-600">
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
                  className="rounded-2xl border border-slate-200 bg-white p-6 hover:border-slate-300 transition"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-slate-100 text-blue-700 flex items-center justify-center shrink-0">
                      <Icon className="h-6 w-6" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h2 className="text-xl font-bold text-slate-900">
                          {forum.title}
                        </h2>
                        <span className="rounded-lg bg-blue-50 px-2.5 py-0.5 text-xs font-bold uppercase text-blue-700">
                          {forum.language === 'english'
                            ? 'English'
                            : 'Français'}
                        </span>
                      </div>

                      <p className="mt-1.5 text-base text-slate-600 leading-relaxed">
                        {forum.description}
                      </p>

                      <p className="mt-3 text-sm font-medium text-slate-500">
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

                  <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                    {forum.postsCount > 0 && forum.lastAuthorName ? (
                      <div className="flex items-center gap-2.5 text-sm text-slate-600">
                        <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white">
                          {authorInitial}
                        </span>
                        <span>
                          {isEs ? 'Última participación por' : 'Last reply by'}{' '}
                          <strong className="text-slate-800">
                            {forum.lastAuthorName}
                          </strong>{' '}
                          · {formatDate(forum.lastPostAt)}
                        </span>
                      </div>
                    ) : (
                      <span className="text-sm text-slate-400">
                        {isEs ? 'Aún no hay publicaciones' : 'No posts yet'}
                      </span>
                    )}

                    <Link
                      href={`/forums/${forum.id}`}
                      className="inline-flex items-center gap-1.5 text-sm sm:text-base font-semibold text-blue-700 hover:underline transition"
                    >
                      <span>{isEs ? 'Entrar al foro' : 'Open forum'}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Modal para crear un nuevo foro */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 px-4">
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-slate-900">
                {isEs ? 'Crear Nuevo Foro' : 'Create New Forum'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {errorMessage && (
              <div className="mb-3 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-800">
                {errorMessage}
              </div>
            )}

            <form onSubmit={handleCreateForum} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">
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
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-base text-slate-900 focus:border-blue-700 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">
                  {isEs ? 'Idioma principal' : 'Main language'}
                </label>
                <select
                  value={newLanguage}
                  onChange={(e) =>
                    setNewLanguage(e.target.value as CourseLanguage)
                  }
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-base text-slate-900 focus:border-blue-700 focus:outline-none"
                >
                  <option value="english">{isEs ? 'Inglés' : 'English'}</option>
                  <option value="french">{isEs ? 'Francés' : 'French'}</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">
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
                  className="w-full rounded-xl border border-slate-300 p-3.5 text-base text-slate-900 focus:border-blue-700 focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  {isEs ? 'Cancelar' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  disabled={creating}
                  className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-60 cursor-pointer"
                >
                  {creating && <Loader2 className="h-4 w-4 animate-spin" />}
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