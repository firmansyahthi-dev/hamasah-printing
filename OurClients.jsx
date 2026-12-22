const clients = [
  'client1.webp',
  'client2.webp',
  'client3.webp',
  'client4.webp',
  'client5.webp',
  'client6.webp',
  'client7.webp',
  'client8.webp',
];

export default function OurClients() {
  return (
    <section className="w-full bg-white py-16 sm:py-20 lg:py-24">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-5 lg:px-8">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-5">
            <span className="w-10 h-[2px] bg-[#D51E42]" />
            <span className="text-[#D51E42] text-xs font-bold tracking-[0.2em] uppercase">
              Our Clients
            </span>
            <span className="w-10 h-[2px] bg-[#D51E42]" />
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#171719]">
            Klien & <span className="text-[#D51E42]">Mitra Kami.</span>
          </h2>

          <p className="text-gray-500 text-sm sm:text-base mt-4">
            Klien Kami adalah mitra dari berbagai sektor—mulai dari institusi
            pendidikan, perusahaan, UMKM, organisasi, hingga komunitas
            kreatif—yang telah mempercayakan kebutuhan percetakan mereka kepada
            kami. Kepercayaan ini menjadi bukti nyata komitmen kami dalam
            menghadirkan layanan profesional dengan hasil cetak berkualitas
            tinggi.{' '}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5">
          {clients.map((client, index) => (
            <div
              key={client}
              className="w-full min-w-0 h-28 sm:h-36 lg:h-40 flex items-center justify-center bg-white border border-gray-100 rounded-xl p-4 sm:p-6 hover:border-[#D51E42]/40 hover:shadow-md transition-all duration-300"
            >
              <img
                src={`/images/clients/${client}`}
                alt={`Klien Hamasah Printing ${index + 1}`}
                loading="lazy"
                className="w-full h-full object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
