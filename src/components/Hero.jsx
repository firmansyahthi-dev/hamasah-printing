import { ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-[#F7F7F7]">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-20 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-red-50 text-[#D51E42] px-4 py-2 rounded-full text-xs font-bold tracking-wider mb-7">
              <span className="w-2 h-2 rounded-full bg-[#D51E42]" />
              ONE STOP PRINTING SERVICE
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-[1.05] tracking-tight text-[#171719]">
              Cetak Ide
              <br />
              Jadi <span className="text-[#D51E42]">Nyata.</span>
            </h1>

            <p className="mt-7 text-gray-600 text-base lg:text-lg leading-relaxed max-w-xl">
              Solusi percetakan profesional untuk berbagai kebutuhan bisnis,
              perusahaan, organisasi, dan personal. Kualitas dan pelayanan
              menjadi prioritas kami.
            </p>

            <div className="flex flex-wrap gap-4 mt-9">
              <a
                href="https://wa.me/6281196002546?text=Halo%20Hamasah%20Printing%2C%20saya%20ingin%20berkonsultasi%20mengenai%20layanan%20percetakan."
                target="_blank"
                rel="noreferrer"
                className="bg-[#D51E42] hover:bg-black text-white px-7 py-4 rounded-lg font-bold flex items-center gap-3 transition"
              >
                Konsultasi Sekarang
                <ArrowUpRight size={19} />
              </a>

              <a
                href="#services"
                className="border border-gray-300 hover:border-[#D51E42] px-7 py-4 rounded-lg font-bold flex items-center gap-3 transition"
              >
                Lihat Layanan
                <ArrowRight size={18} />
              </a>
            </div>

            <div className="mt-12 flex flex-wrap gap-6 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="text-[#D51E42]" size={18} />
                Kualitas Terjaga
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="text-[#D51E42]" size={18} />
                Layanan Terpadu
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -top-8 -right-8 w-40 h-40 bg-[#D51E42] rounded-full opacity-10 blur-2xl" />

            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1562654501-a0ccc0fc3fb1?auto=format&fit=crop&w=1200&q=85"
                alt="Proses produksi percetakan"
                className="w-full h-[380px] lg:h-[540px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 p-7 text-white">
                <p className="text-sm text-white/70 mb-2">HAMASAH PRINTING</p>
                <h3 className="text-2xl font-bold">Your Printing Partner</h3>
              </div>
            </div>

            <div className="absolute -bottom-7 -left-7 bg-white shadow-xl rounded-xl p-5 hidden md:block">
              <div className="text-3xl font-black text-[#D51E42]">2019</div>
              <div className="text-xs text-gray-500 mt-1">Established</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
