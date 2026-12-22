import { ArrowUpRight, MessageCircle, ArrowUp } from 'lucide-react';

const navigation = [
  { label: 'Beranda', href: '#home' },
  { label: 'Tentang Kami', href: '#about' },
  { label: 'Layanan', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Kontak', href: '#kontak' },
];

export default function Footer() {
  return (
    <footer className="w-full bg-[#171719] text-white">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-5 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-16 pb-14 border-b border-white/10">
          {/* Brand */}
          <div className="min-w-0">
            <a href="#home" className="inline-flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-white p-1.5 flex items-center justify-center">
                <img
                  src="favicon.png"
                  alt="Hamasah Printing"
                  className="w-full h-full object-contain"
                />
              </div>

              <div>
                <p className="text-xl font-black tracking-tight">HAMASAH</p>
                <p className="text-gray-400 text-xs tracking-[0.3em]">
                  PRINTING
                </p>
              </div>
            </a>

            <p className="text-gray-400 text-sm leading-relaxed mt-6 max-w-sm">
              One Stop Printing Service. Solusi untuk berbagai kebutuhan
              percetakan Anda.
            </p>

            <p className="text-[#D51E42] text-xs font-bold tracking-widest uppercase mt-6">
              Established Since 2019
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Navigasi</h3>

            <ul className="space-y-4">
              {navigation.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-gray-400 hover:text-[#D51E42] text-sm transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Hubungi Kami</h3>

            <p className="text-gray-400 text-sm leading-relaxed">
              Konsultasikan kebutuhan percetakan Anda bersama Hamasah Printing.
            </p>

            <p className="text-white font-bold mt-5">0811 9600 2546</p>

            <a
              href="https://wa.me/6281196002546?text=Halo%20Hamasah%20Printing%2C%20saya%20ingin%20berkonsultasi."
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 mt-5 bg-[#D51E42] hover:bg-white hover:text-[#171719] text-white px-5 py-3 rounded-lg text-sm font-bold transition-colors"
            >
              <MessageCircle size={17} />
              WhatsApp Kami
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-5 pt-7">
          <p className="text-gray-500 text-xs text-center sm:text-left">
            © {new Date().getFullYear()} Hamasah Printing. All rights reserved.
          </p>

          <a
            href="#home"
            aria-label="Kembali ke atas"
            className="w-10 h-10 rounded-lg border border-white/10 hover:bg-[#D51E42] hover:border-[#D51E42] flex items-center justify-center transition-colors"
          >
            <ArrowUp size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
