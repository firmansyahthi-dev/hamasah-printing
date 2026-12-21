import { ArrowUpRight, MessageCircle, Phone, Clock3 } from 'lucide-react';

export default function Contact() {
  return (
    <section id="kontak" className="w-full bg-white py-16 sm:py-20 lg:py-28">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-5 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="min-w-0">
            <div className="flex items-center gap-3 mb-5">
              <span className="w-10 h-[2px] bg-[#D51E42]" />
              <span className="text-[#D51E42] text-xs font-bold tracking-[0.2em] uppercase">
                Contact Us
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight text-[#171719]">
              Punya Ide untuk
              <br />
              <span className="text-[#D51E42]">Dicetak?</span>
            </h2>

            <p className="text-gray-600 leading-relaxed mt-6 max-w-lg">
              Ceritakan kebutuhan percetakan Anda kepada kami. Tim Hamasah
              Printing siap membantu Anda menemukan solusi cetak yang sesuai.
            </p>

            <a
              href="https://wa.me/6281196002546?text=Halo%20Hamasah%20Printing%2C%20saya%20ingin%20berkonsultasi%20mengenai%20kebutuhan%20percetakan."
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 mt-8 bg-[#D51E42] hover:bg-[#171719] text-white px-7 py-4 rounded-lg font-bold transition-colors"
            >
              Konsultasi via WhatsApp
              <ArrowUpRight size={19} />
            </a>
          </div>

          <div className="w-full min-w-0 bg-[#171719] rounded-2xl p-6 sm:p-8 lg:p-10">
            <h3 className="text-white text-2xl font-bold">Hubungi Kami</h3>

            <p className="text-gray-400 text-sm leading-relaxed mt-3">
              Kami siap menerima pertanyaan dan konsultasi mengenai berbagai
              kebutuhan percetakan.
            </p>

            <div className="space-y-6 mt-9">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 shrink-0 rounded-lg bg-[#D51E42]/15 flex items-center justify-center">
                  <MessageCircle className="text-[#D51E42]" size={21} />
                </div>
                <div className="min-w-0">
                  <p className="text-gray-400 text-xs uppercase tracking-wider">
                    WhatsApp
                  </p>
                  <p className="text-white font-bold mt-1">0811 9600 2546</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 shrink-0 rounded-lg bg-[#D51E42]/15 flex items-center justify-center">
                  <Phone className="text-[#D51E42]" size={21} />
                </div>
                <div className="min-w-0">
                  <p className="text-gray-400 text-xs uppercase tracking-wider">
                    Telepon
                  </p>
                  <p className="text-white font-bold mt-1">0811 9600 2546</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 shrink-0 rounded-lg bg-[#D51E42]/15 flex items-center justify-center">
                  <Clock3 className="text-[#D51E42]" size={21} />
                </div>
                <div className="min-w-0">
                  <p className="text-gray-400 text-xs uppercase tracking-wider">
                    Konsultasi
                  </p>
                  <p className="text-white font-bold mt-1">
                    Hubungi kami melalui WhatsApp
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
