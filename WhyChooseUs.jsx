import {
  Printer,
  Factory,
  ShieldCheck,
  Users,
  ArrowUpRight,
} from 'lucide-react';

const advantages = [
  {
    number: '01',
    icon: Printer,
    title: 'One Stop Printing',
    description:
      'Beragam kebutuhan percetakan tersedia dalam satu layanan terpadu untuk memudahkan pelanggan.',
  },
  {
    number: '02',
    icon: Factory,
    title: 'Production Facility',
    description:
      'Didukung fasilitas dan peralatan produksi untuk menangani berbagai kebutuhan percetakan.',
  },
  {
    number: '03',
    icon: ShieldCheck,
    title: 'Quality Commitment',
    description:
      'Mengutamakan kualitas hasil cetak dan perhatian terhadap setiap proses produksi.',
  },
  {
    number: '04',
    icon: Users,
    title: 'Professional Team',
    description:
      'Didukung tim yang menangani kebutuhan desain, produksi, dan pelayanan pelanggan.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="w-full min-w-0 max-w-full bg-[#171719] py-16 lg:py-28 overflow-x-clip">
      <div className="w-full max-w-7xl min-w-0 mx-auto px-4 sm:px-5 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-end mb-14">
          <div>
            <div className="flex items-center gap-3">
              {' '}
              <span className="w-10 h-[2px] bg-[#D51E42]" />
              <span className="text-[#D51E42] text-xs font-bold tracking-[0.2em] uppercase">
                Why Choose Us
              </span>
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight text-white">
              Lebih dari
              <br />
              Sekadar <span className="text-[#D51E42]">Mencetak.</span>
            </h2>
          </div>

          <p className="w-full min-w-0 max-w-lg text-gray-400 leading-relaxed whitespace-normal break-words">
            Kami berkomitmen menghadirkan solusi percetakan yang mengutamakan
            kualitas, pelayanan, dan kebutuhan setiap pelanggan.
          </p>
        </div>

        <div className="w-full max-w-full border border-white/10 rounded-xl">
          {advantages.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.number}
                className="w-full max-w-full min-w-0 p-5 sm:p-7 lg:p-8 border-b border-white/10 last:border-b-0 hover:bg-white/[0.04] transition-colors"
              >
                <div className="flex items-center justify-between">
                  <Icon
                    size={30}
                    strokeWidth={1.5}
                    className="text-[#D51E42] shrink-0"
                  />

                  <span className="text-gray-600 text-sm font-bold">
                    {item.number}
                  </span>
                </div>

                <h3 className="text-white text-lg sm:text-xl font-bold mt-7 break-words whitespace-normal">
                  {item.title}
                </h3>

                <p className="w-full min-w-0 text-gray-400 text-sm leading-relaxed mt-4 break-words whitespace-normal">
                  {item.description}
                </p>

                <div className="mt-7 w-9 h-[2px] bg-[#D51E42]" />
              </div>
            );
          })}
        </div>

        <div className="mt-12 lg:mt-16 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="text-gray-500 text-xs uppercase tracking-[0.2em]">
              Established Since
            </p>
            <p className="text-white text-4xl font-black mt-2">
              2019<span className="text-[#D51E42]">.</span>
            </p>
          </div>

          <a
            href="https://wa.me/6281196002546?text=Halo%20Hamasah%20Printing%2C%20saya%20ingin%20berkonsultasi."
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 bg-[#D51E42] hover:bg-white hover:text-[#171719] text-white px-7 py-4 rounded-lg font-bold transition-colors"
          >
            Konsultasi Sekarang
            <ArrowUpRight size={19} />
          </a>
        </div>
      </div>
    </section>
  );
}
