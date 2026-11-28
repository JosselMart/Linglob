'use client';

import React, { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, Send, Loader2, MessageSquare } from 'lucide-react';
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
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
          <Loader2 className="h-5 w-5 animate-spin text-[#6495ED] mx-auto mb-2" />
          {isEs ? 'Cargando conversación...' : 'Loading discussion...'}
        </div>
      </DashboardShell>
    );
  }

  if (!forum) {
    return (
      <DashboardShell>
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
          <p className="text-base font-bold text-slate-900">
            {isEs ? 'Foro no encontrado' : 'Forum not found'}
          </p>
          <Link
            href="/forums"
            className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#6495ED] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {isEs ? 'Volver a Foros' : 'Back to Forums'}
          </Link>
        </div>
      </DashboardShell>
    );
  }

  return (
    <DashboardShell>
      <div className="mb-4">
        <Link
          href="/forums"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-[#6495ED]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{isEs ? 'Volver a todos los foros' : 'Back to all forums'}</span>
        </Link>
      </div>

      {/* Cabecera del foro */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 mb-6">
        <div className="flex flex-wrap items-center gap-2 mb-2">
          <span className="rounded bg-blue-50 px-2 py-0.5 text-[10px] font-semibold uppercase text-[#6495ED]">
            {forum.language === 'english' ? 'English' : 'Français'}
          </span>
          <span className="text-xs text-slate-400">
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
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
          {forum.title}
        </h1>
        <p className="mt-1 text-sm text-slate-500">{forum.description}</p>
      </div>

      {/* Lista de publicaciones */}
      <div className="space-y-3 mb-6">
        {posts.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-200 bg-white p-8 text-center">
            <MessageSquare className="h-7 w-7 text-slate-300 mx-auto mb-2" />
            <p className="text-sm text-slate-500">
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
                className="rounded-xl border border-slate-200 bg-white p-5"
              >
                <div className="flex items-center gap-2.5 mb-2.5">
                  <div className="h-8 w-8 rounded-full bg-[#6495ED]/15 text-[#6495ED] font-bold text-xs flex items-center justify-center shrink-0">
                    {initial}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900">
                      {post.authorName}
                    </p>
                    <p className="text-[11px] text-slate-400">{dateText}</p>
                  </div>
                </div>
                <p className="text-sm text-slate-700 whitespace-pre-line leading-relaxed">
                  {post.content}
                </p>
              </div>
            );
          })
        )}
      </div>

      {/* Formulario para escribir una nueva publicación */}
      <form
        onSubmit={handlePublish}
        className="rounded-xl border border-slate-200 bg-white p-5"
      >
        <label className="block text-xs font-semibold text-slate-700 mb-2">
          {isEs
            ? 'Comparte tu duda, práctica u opinión'
            : 'Share your question, practice, or opinion'}
        </label>
        <textarea
          rows={3}
          required
          value={newContent}
          onChange={(e) => setNewContent(e.target.value)}
          placeholder={
            isEs
              ? 'Escribe aquí tu mensaje en español, inglés o francés...'
              : 'Write your message here...'
          }
          className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#6495ED] focus:outline-none"
        />
        <div className="mt-3 flex justify-end">
          <button
            type="submit"
            disabled={publishing || !newContent.trim()}
            className="inline-flex items-center gap-2 rounded-lg bg-[#6495ED] px-4 py-2 text-xs font-semibold text-white hover:bg-[#5282dc] disabled:opacity-60 transition cursor-pointer"
          >
            {publishing ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Send className="h-3.5 w-3.5" />
            )}
            <span>{isEs ? 'Publicar mensaje' : 'Publish post'}</span>
          </button>
        </div>
      </form>
    </DashboardShell>
  );
}
export default function ForumDetailPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#fafbfc]">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#6495ED] border-t-transparent" />
        </div>
      }
    >
      <ForumDetailContent />
    </Suspense>
  );
}