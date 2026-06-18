import ubicacionImg from "../assets/ubicacion.avif";

export default function EventInfo() {
  return (
    <section className="py-20 bg-[#d4a373] flex flex-col items-center">

      <h2 className="text-3xl font-serif text-[#fefae0] mb-16 tracking-widest uppercase">
        ¿Dónde y Cuándo?
      </h2>

      <div className="w-[95%] max-w-6xl grid md:grid-cols-2 gap-8">

        <div className="relative bg-[#1a2a3a] text-[#fefae0] p-12 rounded-sm shadow-2xl border border-[#fefae0]/20 overflow-hidden min-h-[400px] flex items-center justify-center">

          <div className="absolute inset-0 opacity-20 pointer-events-none">
            <div className="absolute top-10 left-10 w-1 h-1 bg-white rounded-full animate-pulse" />
            <div className="absolute top-20 right-20 w-1 h-1 bg-white rounded-full animate-pulse delay-700" />
            <div className="absolute bottom-10 left-1/2 w-1 h-1 bg-white rounded-full animate-pulse delay-1000" />
          </div>

          <div className="space-y-6 text-center relative z-10">
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#fefae0]/60 mb-2">
                Lugar
              </p>
              <p className="text-2xl">Jardín Real</p>
              <p className="text-sm opacity-70">Hermosillo, Sonora</p>
            </div>

            <div className="w-32 h-[1px] bg-[#fefae0]/30 mx-auto" />

            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#fefae0]/60 mb-2">
                Hora
              </p>
              <p className="text-2xl">5:00 PM</p>
            </div>
          </div>
        </div>

        <div className="overflow-hidden shadow-2xl border-4 border-[#fefae0] min-h-[400px]">
          <iframe
            title="Ubicación"
            src="https://www.google.com/maps/embed?pb=TU_CODIGO_DE_MAPS"
            width="100%"
            height="100%"
            className="w-full h-full min-h-[400px]"
            allowFullScreen=""
            loading="lazy"
          />
        </div>

      </div>

      <div className="mt-10 w-[95%] max-w-3xl">
        <div className="overflow-hidden shadow-2xl border-4 border-[#fefae0]">
          <img
            src={ubicacionImg}
            alt="Lugar del evento"
            className="w-full h-[350px] object-cover"
          />
        </div>
      </div>

      <button className="mt-8 text-[10px] uppercase tracking-[0.3em] text-[#fefae0] border-b border-[#fefae0] hover:text-[#1a2a3a] hover:border-[#1a2a3a] transition-colors">
        Ver ubicación en mapa
      </button>

    </section>
  );
}