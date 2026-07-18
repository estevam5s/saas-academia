'use client';
import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import Image from 'next/image';

const links = [
  { label: 'Recursos', href: '/recursos' },
  { label: 'Inteligência Artificial', href: '/inteligencia-artificial' },
  { label: 'Financeiro', href: '/financeiro' },
  { label: 'Preços', href: '/precos' },
  { label: 'Sobre', href: '/sobre' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? 'py-3' : 'py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <nav
          className={`flex items-center justify-between rounded-2xl px-5 py-3 transition-all duration-500 ${
            scrolled ? 'glass shadow-2xl shadow-black/40' : 'bg-transparent'
          }`}
        >
          <a href="/" className="flex items-center gap-2.5 group flex-shrink-0">
            <div className="relative h-9 w-9 flex-shrink-0 group-hover:scale-105 transition-transform duration-300">
              <Image
                src="/images/logo.png"
                alt="GymOS Logo"
                fill
                className="object-contain"
                priority
                sizes="36px"
              />
            </div>
            <span className="text-xl font-bold tracking-tight text-white">
              Gym<span className="text-accent-cyan">OS</span>
            </span>
          </a>

          <div className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white rounded-lg hover:bg-white/5 transition-all duration-200"
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <a
              href="/dashboard"
              className="text-sm font-medium text-slate-300 hover:text-white px-4 py-2 transition-colors"
            >
              Entrar
            </a>
            <a
              href="/precos"
              className="text-sm font-semibold text-white px-5 py-2.5 rounded-xl bg-gradient-to-r from-accent-blue to-accent-cyan hover:shadow-lg hover:shadow-accent-blue/40 hover:scale-105 transition-all duration-300"
            >
              Começar agora
            </a>
          </div>

          <button
            className="md:hidden text-white p-2"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>

        {open && (
          <div className="md:hidden mt-2 glass rounded-2xl p-4 flex flex-col gap-2">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="px-4 py-3 text-sm font-medium text-slate-300 hover:text-white rounded-lg hover:bg-white/5"
              >
                {l.label}
              </a>
            ))}
            <a
              href="/precos"
              onClick={() => setOpen(false)}
              className="mt-2 text-center text-sm font-semibold text-white px-5 py-3 rounded-xl bg-gradient-to-r from-accent-blue to-accent-cyan"
            >
              Começar agora
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
