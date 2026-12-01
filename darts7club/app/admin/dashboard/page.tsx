'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Handshake,
  Newspaper,
  Trophy,
  Medal,
  Images,
  Settings,
  LogOut,
  ArrowUpRight,
  ShieldCheck,
  Loader2,
  Users,
} from 'lucide-react';
import { createSupabaseBrowserClient } from '@/lib/supabase-browser';

const sections = [
  {
    title: 'Partenaires',
    description: 'Ajouter, modifier ou supprimer les sponsors du club.',
    icon: Handshake,
    href: '/admin/partenaires',
    color: 'text-blue-400',
    bg: 'bg-blue-500/10',
  },
  {
    title: 'Actualités',
    description: 'Publier les annonces et les nouvelles du club.',
    icon: Newspaper,
    href: '/admin/actualites',
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
  },
  {
    title: 'Tournois',
    description: 'Publier les résultats et les rapports PDF.',
    icon: Trophy,
    href: '/admin/tournois-open',
    color: 'text-yellow-400',
    bg: 'bg-yellow-500/10',
  },
  {
    title: 'Dart 7 League',
    description: 'Mettre à jour le classement général et les PDF.',
    icon: Medal,
    href: '/admin/league',
    color: 'text-cyan-400',
    bg: 'bg-cyan-500/10',
  },
  {
    title: 'Galerie photos',
    description: 'Ajouter et supprimer les photos du club.',
    icon: Images,
    href: '/admin/galerie',
    color: 'text-purple-400',
    bg: 'bg-purple-500/10',
  },
  {
    title: 'Informations du club',
    description: 'Modifier les horaires et les informations pratiques.',
    icon: Settings,
    href: '/admin/club',
    color: 'text-orange-400',
    bg: 'bg-orange-500/10',
  },
];

export default function AdminDashboardPage() {
  const router = useRouter();
  const [checking, setChecking] = useState(true);
  const [email, setEmail] = useState('');

  useEffect(() => {
    async function verifyAdmin() {
      const supabase = createSupabaseBrowserClient();

      const { data: { user }, error } = await supabase.auth.getUser();

      if (error || !user) {
        router.replace('/admin');
        return;
      }

      const { data: isAdmin, error: adminError } =
        await supabase.rpc('is_admin');

      if (adminError || isAdmin !== true) {
        await supabase.auth.signOut();
        router.replace('/admin');
        return;
      }

      setEmail(user.email ?? '');
      setChecking(false);
    }

    verifyAdmin();
  }, [router]);

  async function handleLogout() {
    const supabase = createSupabaseBrowserClient();
    await supabase.auth.signOut();
    router.replace('/admin');
    router.refresh();
  }

  if (checking) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#050b18]">
        <div className="flex flex-col items-center gap-4 text-blue-400">
          <Loader2 className="h-9 w-9 animate-spin" />
          <p className="text-sm text-slate-400">
            Vérification des autorisations...
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#050b18] text-white">

      {/* En-tête administration */}
      <header className="border-b border-slate-800 bg-[#091426]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 lg:px-8">

          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10">
              <LayoutDashboard className="h-6 w-6 text-blue-400" />
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-400">
                Darts7 Club
              </p>
              <h1 className="text-xl font-black">
                Administration
              </h1>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 rounded-xl border border-slate-700 px-4 py-2.5 text-sm font-semibold text-slate-300 transition hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-400"
          >
            <LogOut className="h-4 w-4" />
            <span className="hidden sm:inline">Déconnexion</span>
          </button>

        </div>
      </header>

      {/* Contenu */}
      <div className="mx-auto max-w-7xl px-5 py-12 lg:px-8">

        {/* Bienvenue */}
        <section className="mb-10">
          <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-emerald-400">
            <ShieldCheck className="h-4 w-4" />
            Accès administrateur sécurisé
          </div>

          <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
            Bienvenue dans ton espace.
          </h2>

          <p className="mt-3 text-slate-400">
            Depuis ce tableau de bord, tu peux gérer le contenu du site Darts7 Club.
          </p>

          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-slate-800 bg-[#0b1425] px-4 py-2 text-sm text-slate-400">
            <Users className="h-4 w-4 text-blue-400" />
            {email}
          </div>
        </section>

        {/* Cartes de gestion */}
        <section>
          <div className="mb-5">
            <h3 className="text-lg font-bold">
              Gestion du site
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Sélectionne une rubrique pour gérer son contenu.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

            {sections.map((section) => {
              const Icon = section.icon;

              return (
                <a
                  key={section.title}
                  href={section.href}
                  className="group rounded-2xl border border-slate-800 bg-[#0b1425] p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:bg-[#101d32]"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${section.bg}`}>
                      <Icon className={`h-6 w-6 ${section.color}`} />
                    </div>

                    <ArrowUpRight className="h-5 w-5 text-slate-600 transition group-hover:text-blue-400" />
                  </div>

                  <h4 className="text-lg font-bold">
                    {section.title}
                  </h4>

                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {section.description}
                  </p>

                  <div className="mt-5 text-sm font-semibold text-blue-400">
                    Accéder à la rubrique →
                  </div>
                </a>
              );
            })}

          </div>
        </section>

        {/* Pied de page */}
        <footer className="mt-14 border-t border-slate-800 pt-6 text-center text-xs text-slate-600">
          DARTS7 CLUB · SÈTE · ESPACE ADMINISTRATION
        </footer>

      </div>
    </main>
  );
}