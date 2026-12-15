'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  BarChart3,
  BookOpen,
  ChevronDown,
  Home,
  LifeBuoy,
  Loader2,
  LogOut,
  Menu,
  MessageSquare,
  Mic,
  Settings,
  User,
  X,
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
  const { firebaseUser, profile, loading, locale, changeLocale, logout } =
    useAuth();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  useEffect(() => {
    if (!loading && !firebaseUser) {
      router.replace('/login');
    }
  }, [loading, firebaseUser, router]);

  if (loading || !firebaseUser) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 gap-3">
        <Loader2 className="h-9 w-9 animate-spin text-blue-700" />
        <p className="text-base font-medium text-slate-600">
          {locale === 'es' ? 'Cargando plataforma...' : 'Loading platform...'}
        </p>
      </div>
    );
  }

  const isEs = locale === 'es';

  const navItems = [
    { href: '/', label: isEs ? 'Inicio' : 'Home', icon: Home },
    { href: '/courses', label: isEs ? 'Cursos' : 'Courses', icon: BookOpen },
    { href: '/tutor', label: isEs ? 'Práctica Oral' : 'Oral Practice', icon: Mic },
    { href: '/forums', label: isEs ? 'Foros' : 'Forums', icon: MessageSquare },
    {
      href: '/analysis',
      label: isEs ? 'Evaluación Escrita' : 'Writing Review',
      icon: BarChart3,
    },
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
  };

  const handleLogout = async () => {
    setUserMenuOpen(false);
    await logout();
    router.replace('/login');
  };

  return (
    <div className="min-h-screen bg-[#F4F6F9] text-slate-900 flex flex-col">
      {/* Barra superior institucional */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200/90">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-18 items-center justify-between gap-4">
            {/* Izquierda: Logo + Navegación escritorio */}
            <div className="flex items-center gap-8">
              <Link href="/" className="shrink-0">
                <LinglobLogo size="sm" />
              </Link>

              <nav className="hidden lg:flex items-center gap-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const active = isRouteActive(item.href);

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-[15px] transition ${
                        active
                          ? 'bg-slate-900 text-white font-semibold'
                          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 font-medium'
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>

            {/* Derecha: Selector rápido ES/EN + Cuenta + Menú móvil */}
            <div className="flex items-center gap-3">
              {/* Selector de idioma rápido y visible */}
              <div
                className="hidden sm:inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 p-1"
                role="group"
                aria-label={isEs ? 'Idioma de interfaz' : 'Interface language'}
              >
                <button
                  type="button"
                  onClick={() => handleLocaleChange('es')}
                  className={`px-2.5 py-1 rounded-md text-xs font-bold transition cursor-pointer ${
                    locale === 'es'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  ES
                </button>
                <button
                  type="button"
                  onClick={() => handleLocaleChange('en')}
                  className={`px-2.5 py-1 rounded-md text-xs font-bold transition cursor-pointer ${
                    locale === 'en'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  EN
                </button>
              </div>

              {/* Menú de usuario */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setUserMenuOpen((prev) => !prev)}
                  className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 hover:bg-slate-50 transition cursor-pointer"
                >
                  {profile?.profilePictureUrl ? (
                    <img
                      src={profile.profilePictureUrl}
                      alt={displayName}
                      className="h-8 w-8 rounded-full object-cover border border-slate-200 shrink-0"
                    />
                  ) : (
                    <div className="h-8 w-8 rounded-full bg-slate-900 text-white font-bold text-sm flex items-center justify-center shrink-0">
                      {avatarInitial}
                    </div>
                  )}
                  <span className="hidden md:block text-sm font-semibold text-slate-800 max-w-[140px] truncate">
                    {displayName}
                  </span>
                  <ChevronDown className="h-4 w-4 text-slate-500 shrink-0" />
                </button>

                {userMenuOpen && (
                  <>
                    <div
                      className="fixed inset-0 z-30"
                      onClick={() => setUserMenuOpen(false)}
                    />
                    <div className="absolute right-0 mt-2 w-64 rounded-xl border border-slate-200 bg-white py-2 shadow-xl z-40">
                      <div className="px-4 py-2.5 border-b border-slate-100">
                        <p className="text-sm font-bold text-slate-900 truncate">
                          {displayName}
                        </p>
                        <p className="text-xs text-slate-500 truncate mt-0.5">
                          {displayEmail}
                        </p>
                      </div>

                      <div className="py-1.5">
                        <Link
                          href="/profile"
                          onClick={() => setUserMenuOpen(false)}
                          className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
                        >
                          <User className="h-4 w-4 text-slate-500" />
                          <span>
                            {isEs ? 'Mi Expediente / Perfil' : 'Academic Profile'}
                          </span>
                        </Link>

                        <Link
                          href="/settings"
                          onClick={() => setUserMenuOpen(false)}
                          className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
                        >
                          <Settings className="h-4 w-4 text-slate-500" />
                          <span>{isEs ? 'Configuración' : 'Settings'}</span>
                        </Link>

                        <Link
                          href="/support"
                          onClick={() => setUserMenuOpen(false)}
                          className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
                        >
                          <LifeBuoy className="h-4 w-4 text-slate-500" />
                          <span>{isEs ? 'Soporte' : 'Support'}</span>
                        </Link>
                      </div>

                      <div className="border-t border-slate-100 pt-1.5">
                        <button
                          type="button"
                          onClick={handleLogout}
                          className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50 cursor-pointer"
                        >
                          <LogOut className="h-4 w-4" />
                          <span>{isEs ? 'Cerrar Sesión' : 'Sign Out'}</span>
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* Botón menú móvil/tablet */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="lg:hidden rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-100"
                aria-label="Abrir menú"
              >
                {mobileMenuOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>

          {/* Navegación móvil desplegable */}
          {mobileMenuOpen && (
            <div className="lg:hidden border-t border-slate-200 py-3 space-y-2">
              <nav className="space-y-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const active = isRouteActive(item.href);

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center gap-3 rounded-xl px-4 py-3 text-base transition ${
                        active
                          ? 'bg-slate-900 text-white font-semibold'
                          : 'text-slate-700 hover:bg-slate-100 font-medium'
                      }`}
                    >
                      <Icon className="h-5 w-5 shrink-0" />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </nav>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between px-2">
                <span className="text-sm font-medium text-slate-600">
                  {isEs ? 'Idioma:' : 'Language:'}
                </span>
                <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-1">
                  <button
                    type="button"
                    onClick={() => handleLocaleChange('es')}
                    className={`px-3 py-1 rounded text-xs font-bold ${
                      locale === 'es'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-500'
                    }`}
                  >
                    Español
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLocaleChange('en')}
                    className={`px-3 py-1 rounded text-xs font-bold ${
                      locale === 'en'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-500'
                    }`}
                  >
                    English
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Área de contenido amplia y legible */}
      <main className="flex-1 mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {children}
      </main>

      <FloatingChatbot />
    </div>
  );
}