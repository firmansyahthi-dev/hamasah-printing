import { ArrowUpRight, CheckCircle2 } from 'lucide-react';

const strengths = [
  'Layanan percetakan terpadu',
  'Didukung fasilitas produksi sendiri',
  'Mengutamakan kualitas hasil cetak',
  'Pelayanan profesional dan responsif',
];

export default function About() {
  return (
    <section id="about" className="bg-white py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="relative w-full min-w-0">
            <div className="absolute -top-4 -left-3 w-20 h-20 sm:w-28 sm:h-28 bg-[#D51E42]/10 rounded-full" />

            <div className="relative flex flex-col gap-3">
              {/* Main Image */}
              <div className="w-full overflow-hidden rounded-xl">
                <img
                  src="https://images.unsplash.com/photo-1562654501-a0ccc0fc3fb1?auto=format&fit=crop&w=1200&q=85"
                  alt="Aktivitas percetakan Hamasah Printing"
                  className="block w-full h-[240px] sm:h-[320px] lg:h-[390px] object-cover object-center"
                />
              </div>

              {/* Secondary Content */}
              <div className="grid grid-cols-2 gap-3">
                <img
                  src="https://images.unsplash.com/photo-1504274066651-8d31a536b11a?auto=format&fit=crop&w=600&q=85"
                  alt="Hasil produksi percetakan"
                  className="block w-full h-[120px] sm:h-[160px] object-cover rounded-xl"
                />

                <div className="bg-[#D51E42] rounded-xl p-4 sm:p-5 min-h-[120px] sm:min-h-[160px] flex flex-col justify-center text-white">
                  <span className="text-3xl sm:text-4xl font-black">2019</span>
                  <span className="text-[10px] sm:text-xs mt-2 text-white/80 uppercase tracking-wider">
                    Tahun Berdiri
                  </span>
                </div>
              </div>
            </div>

            {/* Commitment Card */}
            <div className="mt-4 sm:mt-5 bg-white shadow-lg border border-gray-100 rounded-lg px-5 py-4 w-fit">
              <p className="text-xs text-gray-500">Komitmen Kami</p>
              <p className="font-bold text-gray-900 mt-1">Quality & Service</p>
            </div>
          </div>

          {/* Content */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="w-10 h-[2px] bg-[#D51E42]" />
              <span className="text-[#D51E42] text-xs font-bold tracking-[0.2em] uppercase">
                About Hamasah
              </span>
            </div>

            <h2 className="text-4xl lg:text-5xl font-black leading-tight text-[#171719]">
              Your Trusted
              <br />
              Printing <span className="text-[#D51E42]">Partner.</span>
            </h2>

            <p className="mt-7 text-gray-600 leading-relaxed">
              Hamasah Printing merupakan perusahaan yang bergerak di bidang jasa
              percetakan dan layanan grafis. Berdiri sejak tahun 2019, kami
              hadir untuk memenuhi berbagai kebutuhan percetakan bisnis,
              perusahaan, organisasi, maupun personal.
            </p>

            <p className="mt-4 text-gray-600 leading-relaxed">
              Dengan konsep One Stop Printing Service, kami menyediakan beragam
              solusi percetakan yang didukung fasilitas produksi dan tim
              profesional, dengan mengutamakan kualitas serta pelayanan kepada
              pelanggan.
            </p>

            <div className="mt-8 grid sm:grid-cols-2 gap-x-5 gap-y-4">
              {strengths.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2
                    size={19}
                    className="text-[#D51E42] shrink-0 mt-0.5"
                  />
                  <span className="text-sm text-gray-700 font-medium">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <a
              href="https://wa.me/6281196002546?text=Halo%20Hamasah%20Printing%2C%20saya%20ingin%20mengetahui%20lebih%20lanjut%20tentang%20perusahaan."
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 mt-10 bg-[#171719] hover:bg-[#D51E42] text-white px-7 py-4 rounded-lg font-semibold transition"
            >
              Kenali Kami Lebih Lanjut
              <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
