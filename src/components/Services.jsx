import { ArrowUpRight } from 'lucide-react';

const services = [
  {
    number: '01',
    title: 'Brosur',
    description:
      'Media promosi dan informasi untuk memperkenalkan produk maupun layanan bisnis Anda.',
    image:
      'https://images.unsplash.com/photo-1586282391129-76a6df230234?auto=format&fit=crop&w=700&q=85',
  },
  {
    number: '02',
    title: 'Kalender',
    description:
      'Kalender custom sebagai media promosi sekaligus identitas perusahaan.',
    image:
      'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=700&q=85',
  },
  {
    number: '03',
    title: 'Majalah',
    description:
      'Produksi majalah dengan tampilan profesional untuk kebutuhan publikasi.',
    image:
      'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=700&q=85',
  },
  {
    number: '04',
    title: 'Buku',
    description:
      'Solusi pencetakan buku dengan berbagai pilihan spesifikasi dan finishing.',
    image:
      'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=700&q=85',
  },
  {
    number: '05',
    title: 'Yearbook',
    description:
      'Dokumentasi momen berharga dalam bentuk buku kenangan berkualitas.',
    image:
      'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=700&q=85',
  },
  {
    number: '06',
    title: 'Packaging',
    description:
      'Kemasan produk yang menarik untuk meningkatkan nilai dan identitas brand.',
    image:
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=700&q=85',
  },
  {
    number: '07',
    title: 'Company Profile',
    description:
      'Media presentasi perusahaan untuk membangun citra profesional bisnis Anda.',
    image:
      'https://images.unsplash.com/photo-1542435503-956c469947f6?auto=format&fit=crop&w=700&q=85',
  },
  {
    number: '08',
    title: 'Paper Bag',
    description:
      'Paper bag custom untuk kebutuhan packaging, promosi, dan branding.',
    image:
      'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&w=700&q=85',
  },
];

export default function Services() {
  const whatsapp = (service) => {
    const message = `Halo Hamasah Printing, saya ingin berkonsultasi mengenai layanan ${service}. Mohon informasi lebih lanjut.`;
    return `https://wa.me/6281196002546?text=${encodeURIComponent(message)}`;
  };

  return (
    <section id="services" className="bg-[#F7F7F7] py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12 lg:mb-16">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-5">
              <span className="w-10 h-[2px] bg-[#D51E42]" />
              <span className="text-[#D51E42] text-xs font-bold tracking-[0.2em] uppercase">
                Our Services
              </span>
            </div>

            <h2 className="text-4xl sm:text-5xl font-black leading-tight text-[#171719]">
              Solusi Cetak untuk
              <br className="hidden sm:block" />
              Setiap <span className="text-[#D51E42]">Kebutuhan.</span>
            </h2>
          </div>

          <p className="text-gray-600 leading-relaxed max-w-md">
            Beragam layanan percetakan untuk mendukung kebutuhan bisnis,
            perusahaan, organisasi, dan personal Anda.
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-[repeat(2,minmax(0,1fr))] lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6 w-full">
          {services.map((service) => (
            <a
              key={service.number}
              href={whatsapp(service.title)}
              target="_blank"
              rel="noreferrer"
              className="group bg-white rounded-xl overflow-hidden border border-gray-100 hover:border-[#D51E42]/40 hover:shadow-xl transition-all duration-300"
            >
              {/* Image */}
              <div className="relative overflow-hidden aspect-[4/3] bg-white sm:bg-gray-100">
                <img
                  src={service.image}
                  alt={`Layanan percetakan ${service.title}`}
                  loading="lazy"
                  className="w-full h-full object-contain sm:object-cover group-hover:scale-105 transition-transform duration-500"
                />

                <div className="absolute top-3 left-3 bg-white/95 rounded px-2.5 py-1">
                  <span className="text-xs font-bold text-[#D51E42]">
                    {service.number}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base sm:text-lg font-bold text-[#171719] group-hover:text-[#D51E42] transition-colors">
                    {service.title}
                  </h3>

                  <ArrowUpRight
                    size={18}
                    className="text-gray-400 group-hover:text-[#D51E42] group-hover:-translate-y-1 group-hover:translate-x-1 transition-all shrink-0"
                  />
                </div>

                <p className="mt-2 text-xs sm:text-sm text-gray-500 leading-relaxed">
                  {service.description}
                </p>

                <div className="mt-4 pt-3 border-t border-gray-100">
                  <span className="text-xs font-bold text-[#D51E42]">
                    Konsultasi Layanan
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 lg:mt-16 bg-[#171719] rounded-2xl p-7 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl sm:text-3xl font-black text-white">
              Punya Kebutuhan Cetak?
            </h3>
            <p className="text-gray-400 mt-2 text-sm sm:text-base">
              Diskusikan kebutuhan percetakan Anda bersama tim kami.
            </p>
          </div>

          <a
            href={whatsapp('percetakan')}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-3 bg-[#D51E42] hover:bg-white hover:text-[#171719] text-white px-6 py-4 rounded-lg font-bold transition-colors whitespace-nowrap"
          >
            Hubungi Kami
            <ArrowUpRight size={19} />
          </a>
        </div>
      </div>
    </section>
  );
}
