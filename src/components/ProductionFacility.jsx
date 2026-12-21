import { ArrowUpRight, CheckCircle2 } from 'lucide-react';

const highlights = [
  'Beragam kebutuhan percetakan',
  'Perhatian pada kualitas hasil cetak',
  'Proses produksi yang terencana',
];

export default function ProductionFacility() {
  return (
    <section className="w-full bg-white py-16 sm:py-20 lg:py-28">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-5 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Visual */}
          <div className="w-full min-w-0">
            <div className="relative w-full rounded-2xl overflow-hidden bg-gray-100">
              <img
                src="https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&w=1200&q=85"
                alt="Ilustrasi fasilitas produksi percetakan"
                className="block w-full h-auto object-contain"
              />
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-4 mt-4">
              <div className="bg-[#171719] rounded-xl p-4 sm:p-5">
                <p className="text-[#D51E42] text-2xl sm:text-3xl font-black">
                  2019
                </p>
                <p className="text-gray-400 text-xs sm:text-sm mt-1">
                  Established Since
                </p>
              </div>

              <div className="bg-[#D51E42] rounded-xl p-4 sm:p-5">
                <p className="text-white text-lg sm:text-xl font-black">
                  One Stop
                </p>
                <p className="text-white/80 text-xs sm:text-sm mt-1">
                  Printing Service
                </p>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="w-full min-w-0">
            <div className="flex items-center gap-3 mb-5">
              <span className="w-10 h-[2px] bg-[#D51E42]" />
              <span className="text-[#D51E42] text-xs font-bold tracking-[0.2em] uppercase">
                Our Production Facility
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight text-[#171719]">
              Mendukung Setiap
              <br />
              <span className="text-[#D51E42]">Kebutuhan Cetak.</span>
            </h2>

            <p className="text-gray-600 leading-relaxed mt-6">
              Hamasah Printing hadir sebagai solusi untuk berbagai kebutuhan
              percetakan. Kami memperhatikan setiap proses agar hasil cetak
              dapat memenuhi kebutuhan pelanggan.
            </p>

            <div className="space-y-4 mt-7">
              {highlights.map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2
                    size={20}
                    className="text-[#D51E42] shrink-0 mt-0.5"
                  />
                  <span className="text-[#171719] text-sm sm:text-base">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <a
              href="https://wa.me/6281196002546?text=Halo%20Hamasah%20Printing%2C%20saya%20ingin%20mengetahui%20layanan%20percetakan."
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 mt-9 bg-[#171719] hover:bg-[#D51E42] text-white px-6 py-4 rounded-lg font-bold transition-colors"
            >
              Konsultasi Kebutuhan Cetak
              <ArrowUpRight size={19} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
