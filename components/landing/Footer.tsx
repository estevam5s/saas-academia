'use client';
import Image from 'next/image';
import { Twitter, Instagram, Linkedin, Youtube } from 'lucide-react';

const cols = [
  {
    title: 'Produto',
    links: [
      { label: 'Recursos', href: '/recursos' },
      { label: 'Inteligência Artificial', href: '/inteligencia-artificial' },
      { label: 'Financeiro', href: '/financeiro' },
      { label: 'Aplicativo', href: '/aplicativo' },
      { label: 'White Label', href: '/white-label' },
      { label: 'API & Webhooks', href: '/api-webhooks' },
    ],
  },
  {
    title: 'Soluções',
    links: [
      { label: 'Academias', href: '/solucoes/academias' },
      { label: 'Estúdios fitness', href: '/solucoes/studios-fitness' },
      { label: 'Boxes de CrossFit', href: '/solucoes/boxes-crossfit' },
      { label: 'Pilates', href: '/solucoes/pilates' },
      { label: 'Personal trainers', href: '/solucoes/personal-trainers' },
      { label: 'Redes de academias', href: '/solucoes/redes-academias' },
    ],
  },
  {
    title: 'Empresa',
    links: [
      { label: 'Sobre nós', href: '/sobre' },
      { label: 'Blog', href: '/blog' },
      { label: 'Carreiras', href: '/carreiras' },
      { label: 'Imprensa', href: '/imprensa' },
      { label: 'Parceiros', href: '/parceiros' },
      { label: 'Contato', href: '/contato' },
    ],
  },
  {
    title: 'Recursos',
    links: [
      { label: 'Central de ajuda', href: '/ajuda' },
      { label: 'Documentação', href: '/docs' },
      { label: 'Status', href: '/status' },
      { label: 'Comunidade', href: '/comunidade' },
      { label: 'Webinars', href: '/webinars' },
      { label: 'Calculadora de ROI', href: '/calculadora-roi' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Termos de uso', href: '/termos' },
      { label: 'Privacidade', href: '/privacidade' },
      { label: 'LGPD', href: '/lgpd' },
      { label: 'Cookies', href: '/cookies' },
      { label: 'Segurança', href: '/seguranca' },
      { label: 'SLA', href: '/sla' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <a href="/" className="flex items-center gap-2.5 mb-4 group">
              <div className="relative h-9 w-9 flex-shrink-0 group-hover:scale-105 transition-transform duration-300">
                <Image
                  src="/images/logo.png"
                  alt="GymOS Logo"
                  fill
                  className="object-contain"
                  sizes="36px"
                />
              </div>
              <span className="text-xl font-bold text-white">
                Gym<span className="text-accent-cyan">OS</span>
              </span>
            </a>
            <p className="text-sm text-slate-400 leading-relaxed mb-4 max-w-xs">
              A plataforma de gestão inteligente para academias que querem escalar sem caos.
            </p>
            <div className="flex gap-2">
              {[Twitter, Instagram, Linkedin, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-lg glass-light flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 hover:scale-110 transition-all duration-200"
                  aria-label="Rede social"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {cols.map((col, i) => (
            <div key={i}>
              <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">{col.title}</h4>
              <ul className="space-y-2.5">
                {col.links.map((l, j) => (
                  <li key={j}>
                    <a
                      href={l.href}
                      className="text-sm text-slate-400 hover:text-white hover:translate-x-1 inline-flex transition-all duration-200"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500">
            © 2025 GymOS Tecnologia Ltda. CNPJ 00.000.000/0001-00. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-4 text-xs text-slate-500">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-emerald animate-pulse" />
              Todos os sistemas operacionais
            </span>
            <span>·</span>
            <span>Feito no Brasil</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
