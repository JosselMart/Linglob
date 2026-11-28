'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Home,
  BookOpen,
  Mic,
  MessageSquare,
  Sparkles,
  User,
  Settings,
  Languages,
  LifeBuoy,
  LogOut,
  ChevronRight,
  Menu,
  X,
  Loader2,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { LinglobLogo } from '@/components/LinglobLogo';
import { FloatingChatbot } from '@/components/FloatingChatbot';
import { SupportedLocale } from '@/types/linglob';

interface DashboardShellProps {
  children: React.ReactNode;
}

export function DashboardShell({ children }: DashboardShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { firebaseUser, profile, loading, locale, changeLocale, logout } = useAuth();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [langSubmenuOpen, setLangSubmenuOpen] = useState(false);

  useEffect(() => {
    if (!loading && !firebaseUser) {
      router.replace('/login');
    }
  }, [loading, firebaseUser, router]);

  if (loading || !firebaseUser) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-white gap-3">
        <Loader2 className="h-8 w-8 animate-spin text-[#6495ED]" />
        <p className="text-sm text-slate-500">
          {locale === 'es' ? 'Cargando LinGlob...' : 'Loading LinGlob...'}
        </p>
      </div>
    );
  }

  const isEs = locale === 'es';

  const navItems = [
    { href: '/', label: isEs ? 'Inicio' : 'Home', icon: Home },
    { href: '/courses', label: isEs ? 'Cursos' : 'Courses', icon: BookOpen },
    { href: '/tutor', label: isEs ? 'Tutor IA' : 'AI Tutor', icon: Mic },
    { href: '/forums', label: isEs ? 'Foros' : 'Forums', icon: MessageSquare },
    { href: '/analysis', label: isEs ? 'Análisis IA' : 'AI Analysis', icon: Sparkles },
  ];

  const isRouteActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  const displayName =
    profile?.nickname || firebaseUser.displayName || 'Estudiante';
  const displayEmail = profile?.email || firebaseUser.email || '';
  const avatarInitial = displayName.charAt(0).toUpperCase();

  const handleLocaleChange = async (nextLocale: SupportedLocale) => {
    await changeLocale(nextLocale);
    setLangSubmenuOpen(false);
    setUserMenuOpen(false);
  };

  const handleLogout = async () => {
    setUserMenuOpen(false);
    await logout();
    router.replace('/login');
  };

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between bg-white border-r border-slate-200 px-3 py-4">
      <div>
        <div className="px-2 pb-5">
          <Link href="/" onClick={() => setMobileMenuOpen(false)}>
            <LinglobLogo size="sm" />
          </Link>
        </div>

        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isRouteActive(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition ${
                  active
                    ? 'bg-slate-100/90 text-slate-900 font-medium border border-[#6495ED]/60 shadow-[0_1px_2px_rgba(100,149,237,0.08)]'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 border border-transparent'
                }`}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 ${
                    active ? 'text-[#6495ED]' : 'text-slate-500'
                  }`}
                />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Menú inferior de usuario (SIN Facturación) */}
      <div className="relative pt-3 border-t border-slate-100">
        {userMenuOpen && (
          <div className="absolute bottom-full left-0 mb-2 w-60 rounded-xl border border-slate-200 bg-white py-1.5 shadow-lg z-40">
            <div className="px-3.5 py-2 border-b border-slate-100">
              <p className="text-xs font-bold text-slate-900 truncate uppercase">
                {displayName}
              </p>
              <p className="text-[11px] text-slate-500 truncate">{displayEmail}</p>
            </div>

            <div className="py-1">
              <Link
                href="/profile"
                onClick={() => {
                  setUserMenuOpen(false);
                  setMobileMenuOpen(false);
                }}
                className="flex items-center gap-2.5 px-3.5 py-2 text-sm text-slate-700 hover:bg-slate-50"
              >
                <User className="h-4 w-4 text-slate-500" />
                <span>{isEs ? 'Perfil' : 'Profile'}</span>
              </Link>

              <Link
                href="/settings"
                onClick={() => {
                  setUserMenuOpen(false);
                  setMobileMenuOpen(false);
                }}
                className="flex items-center gap-2.5 px-3.5 py-2 text-sm text-slate-700 hover:bg-slate-50"
              >
                <Settings className="h-4 w-4 text-slate-500" />
                <span>{isEs ? 'Configuración' : 'Settings'}</span>
              </Link>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => setLangSubmenuOpen((prev) => !prev)}
                  className="w-full flex items-center justify-between px-3.5 py-2 text-sm text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  <span className="flex items-center gap-2.5">
                    <Languages className="h-4 w-4 text-slate-500" />
                    <span>{isEs ? 'Idioma' : 'Language'}</span>
                  </span>
                  <ChevronRight className="h-4 w-4 text-slate-400" />
                </button>

                {langSubmenuOpen && (
                  <div className="mx-2 mb-1 rounded-lg bg-slate-50 border border-slate-200 p-1">
                    <button
                      type="button"
                      onClick={() => handleLocaleChange('es')}
                      className={`w-full rounded px-2.5 py-1.5 text-left text-xs cursor-pointer ${
                        locale === 'es'
                          ? 'bg-white font-semibold text-[#6495ED] shadow-xs'
                          : 'text-slate-700 hover:bg-white'
                      }`}
                    >
                      Español
                    </button>
                    <button
                      type="button"
                      onClick={() => handleLocaleChange('en')}
                      className={`w-full rounded px-2.5 py-1.5 text-left text-xs cursor-pointer ${
                        locale === 'en'
                          ? 'bg-white font-semibold text-[#6495ED] shadow-xs'
                          : 'text-slate-700 hover:bg-white'
                      }`}
                    >
                      English
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="border-t border-slate-100 py-1">
              <Link
                href="/support"
                onClick={() => {
                  setUserMenuOpen(false);
                  setMobileMenuOpen(false);
                }}
                className="flex items-center gap-2.5 px-3.5 py-2 text-sm text-slate-700 hover:bg-slate-50"
              >
                <LifeBuoy className="h-4 w-4 text-slate-500" />
                <span>{isEs ? 'Soporte' : 'Support'}</span>
              </Link>
            </div>

            <div className="border-t border-slate-100 pt-1">
              <button
                type="button"
                onClick={handleLogout}
                className="w-full flex items-center gap-2.5 px-3.5 py-2 text-sm text-slate-700 hover:bg-red-50 hover:text-red-600 cursor-pointer"
              >
                <LogOut className="h-4 w-4" />
                <span>{isEs ? 'Cerrar Sesión' : 'Sign Out'}</span>
              </button>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => {
            setUserMenuOpen((prev) => !prev);
            setLangSubmenuOpen(false);
          }}
          className="w-full flex items-center gap-2.5 rounded-lg p-2 text-left hover:bg-slate-50 transition cursor-pointer"
        >
          {profile?.profilePictureUrl ? (
            <img
              src={profile.profilePictureUrl}
              alt={displayName}
              className="h-8 w-8 rounded-full object-cover border border-slate-200 shrink-0"
            />
          ) : (
            <div className="h-8 w-8 rounded-full bg-[#6495ED]/15 text-[#6495ED] font-semibold text-xs flex items-center justify-center shrink-0">
              {avatarInitial}
            </div>
          )}
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold text-slate-800 truncate uppercase">
              {displayName}
            </p>
            <p className="text-[11px] text-slate-500 truncate">{displayEmail}</p>
          </div>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#fafbfc] flex flex-col md:flex-row">
      <header className="md:hidden flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 sticky top-0 z-30">
        <Link href="/">
          <LinglobLogo size="sm" />
        </Link>
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="rounded-md p-1.5 text-slate-600 hover:bg-slate-100"
          aria-label="Abrir menú"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </header>

      <aside className="hidden md:block w-60 shrink-0 sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 md:hidden flex">
          <div className="w-64 h-full">{sidebarContent}</div>
          <div
            className="flex-1 bg-slate-900/30"
            onClick={() => setMobileMenuOpen(false)}
          />
        </div>
      )}

      <main className="flex-1 min-w-0 px-4 py-6 sm:px-8 sm:py-8">
        <div className="mx-auto max-w-6xl">{children}</div>
      </main>

      {/* Botón azul flotante del Chatbot en todas las vistas privadas */}
      <FloatingChatbot />
    </div>
  );
}