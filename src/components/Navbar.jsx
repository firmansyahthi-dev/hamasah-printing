import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const links = [
  { label: 'Beranda', href: '#home' },
  { label: 'Tentang Kami', href: '#about' },
  { label: 'Layanan', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Kontak', href: '#contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const whatsapp = 'https://wa.me/6281196002546';

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-100">
      <nav className="max-w-7xl mx-auto px-5 lg:px-8 h-20 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-[#D51E42] rounded-lg flex items-center justify-center text-white font-black text-xl">
            H
          </div>
          <div className="leading-tight">
            <div className="font-black tracking-tight text-lg">HAMASAH</div>
            <div className="text-[10px] tracking-[0.25em] text-gray-500">
              PRINTING
            </div>
          </div>
        </a>

        <div className="hidden lg:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-gray-600 hover:text-[#D51E42] transition"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden lg:block">
          <a
            href={whatsapp}
            target="_blank"
            rel="noreferrer"
            className="bg-[#D51E42] text-white px-5 py-3 rounded-lg text-sm font-semibold hover:bg-black transition flex items-center gap-2"
          >
            Hubungi Kami <ArrowUpRight size={16} />
          </a>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden p-2"
          aria-label="Toggle navigation"
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      {open && (
        <div className="lg:hidden bg-white border-t border-gray-100 px-5 py-5 space-y-4">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block text-sm font-medium text-gray-700"
            >
              {link.label}
            </a>
          ))}
          <a
            href={whatsapp}
            target="_blank"
            rel="noreferrer"
            className="block bg-[#D51E42] text-white text-center rounded-lg py-3 font-semibold"
          >
            Hubungi Kami
          </a>
        </div>
      )}
    </header>
  );
}
