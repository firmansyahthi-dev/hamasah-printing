import { ArrowUpRight } from 'lucide-react';

const projects = [
  {
    title: 'Brosur & Flyer',
    category: 'Commercial Printing',
    image:
      'https://images.unsplash.com/photo-1586953208448-b95a79798f07?auto=format&fit=crop&w=900&q=85',
  },
  {
    title: 'Kalender',
    category: 'Promotional Printing',
    image:
      'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=900&q=85',
  },
  {
    title: 'Buku & Majalah',
    category: 'Publication Printing',
    image:
      'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=900&q=85',
  },
  {
    title: 'Packaging',
    category: 'Packaging Printing',
    image:
      'https://images.unsplash.com/photo-1607166452427-7e4477079cb9?auto=format&fit=crop&w=900&q=85',
  },
  {
    title: 'Company Profile',
    category: 'Corporate Printing',
    image:
      'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=900&q=85',
  },
  {
    title: 'Paper Bag',
    category: 'Custom Printing',
    image:
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=85',
  },
];

export default function Portfolio() {
  return (
    <section
      id="portfolio"
      className="w-full bg-[#F7F7F7] py-16 sm:py-20 lg:py-28"
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-5 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <span className="w-10 h-[2px] bg-[#D51E42]" />
              <span className="text-[#D51E42] text-xs font-bold tracking-[0.2em] uppercase">
                Our Portfolio
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#171719] leading-tight">
              Hasil Karya
              <br />
              <span className="text-[#D51E42]">Pilihan Kami.</span>
            </h2>
          </div>

          <p className="text-gray-500 leading-relaxed max-w-md">
            Berbagai contoh produk percetakan untuk kebutuhan promosi,
            publikasi, dan identitas perusahaan.
          </p>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="group min-w-0 w-full bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="relative w-full aspect-[4/3] bg-gray-100 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />

                <div className="absolute top-3 left-3 bg-white/90 text-[#171719] text-[10px] sm:text-xs font-bold px-3 py-2 rounded-md">
                  {String(index + 1).padStart(2, '0')}
                </div>
              </div>

              <div className="p-3 sm:p-5">
                <p className="text-[#D51E42] text-[9px] sm:text-xs font-bold uppercase tracking-wider">
                  {project.category}
                </p>

                <div className="flex items-center justify-between gap-2 mt-2">
                  <h3 className="text-[#171719] text-sm sm:text-lg font-bold break-words">
                    {project.title}
                  </h3>

                  <ArrowUpRight size={18} className="text-[#D51E42] shrink-0" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <p className="text-gray-500 text-sm mb-5">
            Punya kebutuhan percetakan khusus?
          </p>

          <a
            href="https://wa.me/6281196002546?text=Halo%20Hamasah%20Printing%2C%20saya%20ingin%20berkonsultasi%20mengenai%20portfolio%20percetakan."
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 bg-[#D51E42] hover:bg-[#171719] text-white px-7 py-4 rounded-lg font-bold transition-colors"
          >
            Diskusikan Proyek Anda
            <ArrowUpRight size={19} />
          </a>
        </div>
      </div>
    </section>
  );
}
