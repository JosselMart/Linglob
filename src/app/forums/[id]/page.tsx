'use client';

import React, { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, Loader2, MessageSquare, Send } from 'lucide-react';
import { DashboardShell } from '@/components/DashboardShell';
import { useAuth } from '@/context/AuthContext';
import {
  createForumPost,
  getForumById,
  getForumPosts,
} from '@/lib/forumService';
import { ForumPost, ForumTopic } from '@/types/linglob';

function ForumDetailContent() {
  const params = useParams<{ id: string }>();
  const forumId = params?.id ?? '';
  const { firebaseUser, profile, locale } = useAuth();

  const [forum, setForum] = useState<ForumTopic | null>(null);
  const [posts, setPosts] = useState<ForumPost[]>([]);
  const [loadingData, setLoadingData] = useState(true);
  const [newContent, setNewContent] = useState('');
  const [publishing, setPublishing] = useState(false);

  useEffect(() => {
    let active = true;

    async function load() {
      if (!forumId) return;
      try {
        const [forumData, postList] = await Promise.all([
          getForumById(forumId),
          getForumPosts(forumId),
        ]);
        if (active) {
          setForum(forumData);
          setPosts(postList);
        }
      } catch (error) {
        console.error('Error al cargar detalle del foro:', error);
      } finally {
        if (active) setLoadingData(false);
      }
    }

    load();
    return () => {
      active = false;
    };
  }, [forumId]);

  const isEs = locale === 'es';

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!firebaseUser || !forum || !newContent.trim()) return;

    setPublishing(true);
    try {
      const authorName =
        profile?.nickname || firebaseUser.displayName || 'Estudiante';

      const createdPost = await createForumPost({
        forumId: forum.id,
        authorUid: firebaseUser.uid,
        authorName,
        content: newContent,
      });

      setPosts((prev) => [...prev, createdPost]);
      setForum((prev) =>
        prev
          ? {
              ...prev,
              postsCount: prev.postsCount + 1,
              lastAuthorName: authorName,
              lastPostAt: createdPost.createdAt,
            }
          : prev
      );
      setNewContent('');
    } catch (error) {
      console.error('Error al publicar mensaje:', error);
    } finally {
      setPublishing(false);
    }
  };

  if (loadingData) {
    return (
      <DashboardShell>
        <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center text-base text-slate-500">
          <Loader2 className="h-6 w-6 animate-spin text-blue-700 mx-auto mb-2" />
          {isEs ? 'Cargando conversación...' : 'Loading discussion...'}
        </div>
      </DashboardShell>
    );
  }

  if (!forum) {
    return (
      <DashboardShell>
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
          <p className="text-xl font-bold text-slate-900">
            {isEs ? 'Foro no encontrado' : 'Forum not found'}
          </p>
          <Link
            href="/forums"
            className="mt-3 inline-flex items-center gap-2 text-base font-semibold text-blue-700 hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            {isEs ? 'Volver a Foros' : 'Back to Forums'}
          </Link>
        </div>
      </DashboardShell>
    );
  }

  return (
    <DashboardShell>
      <div className="space-y-6">
        <div>
          <Link
            href="/forums"
            className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-slate-600 hover:text-slate-900"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>
              {isEs ? 'Volver a todos los foros' : 'Back to all forums'}
            </span>
          </Link>
        </div>

        {/* Cabecera del foro */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7">
          <div className="flex flex-wrap items-center gap-2.5 mb-2">
            <span className="rounded-lg bg-blue-50 px-2.5 py-0.5 text-xs font-bold uppercase text-blue-700">
              {forum.language === 'english' ? 'English' : 'Français'}
            </span>
            <span className="text-sm font-medium text-slate-500">
              · {posts.length}{' '}
              {posts.length === 1
                ? isEs
                  ? 'publicación'
                  : 'post'
                : isEs
                ? 'publicaciones'
                : 'posts'}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            {forum.title}
          </h1>
          <p className="mt-1.5 text-base text-slate-600 leading-relaxed">
            {forum.description}
          </p>
        </div>

        {/* Lista de publicaciones */}
        <div className="space-y-3.5">
          {posts.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
              <MessageSquare className="h-8 w-8 text-slate-300 mx-auto mb-2" />
              <p className="text-base text-slate-500">
                {isEs
                  ? 'Todavía no hay mensajes en este foro. ¡Sé el primero en participar!'
                  : 'No messages in this forum yet. Be the first to contribute!'}
              </p>
            </div>
          ) : (
            posts.map((post) => {
              const initial = post.authorName.charAt(0).toUpperCase();
              const dateText = new Date(post.createdAt).toLocaleString(
                isEs ? 'es-MX' : 'en-US',
                {
                  dateStyle: 'medium',
                  timeStyle: 'short',
                }
              );

              return (
                <div
                  key={post.id}
                  className="rounded-2xl border border-slate-200 bg-white p-6"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="h-9 w-9 rounded-full bg-slate-900 text-white font-bold text-sm flex items-center justify-center shrink-0">
                      {initial}
                    </div>
                    <div>
                      <p className="text-sm sm:text-base font-bold text-slate-900">
                        {post.authorName}
                      </p>
                      <p className="text-xs sm:text-sm text-slate-500">
                        {dateText}
                      </p>
                    </div>
                  </div>
                  <p className="text-base text-slate-800 whitespace-pre-line leading-relaxed">
                    {post.content}
                  </p>
                </div>
              );
            })
          )}
        </div>

        {/* Formulario para nueva publicación */}
        <form
          onSubmit={handlePublish}
          className="rounded-2xl border border-slate-200 bg-white p-6"
        >
          <label className="block text-sm font-bold text-slate-700 mb-2">
            {isEs
              ? 'Comparte tu duda, práctica u opinión'
              : 'Share your question, practice, or opinion'}
          </label>
          <textarea
            rows={4}
            required
            value={newContent}
            onChange={(e) => setNewContent(e.target.value)}
            placeholder={
              isEs
                ? 'Escribe aquí tu mensaje en español, inglés o francés...'
                : 'Write your message here...'
            }
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none leading-relaxed"
          />
          <div className="mt-4 flex justify-end">
            <button
              type="submit"
              disabled={publishing || !newContent.trim()}
              className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm sm:text-base font-semibold text-white hover:bg-slate-800 disabled:opacity-60 transition cursor-pointer"
            >
              {publishing ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Send className="h-4 w-4" />
              )}
              <span>{isEs ? 'Publicar mensaje' : 'Publish post'}</span>
            </button>
          </div>
        </form>
      </div>
    </DashboardShell>
  );
}

export default function ForumDetailPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-slate-50">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-700 border-t-transparent" />
        </div>
      }
    >
      <ForumDetailContent />
    </Suspense>
  );
}