export default function Registry() {
  return (
    <section className="py-24 bg-[#fefae0] text-[#606c38] px-6">
      <div className="max-w-4xl mx-auto text-center">
        
        {/* ENCABEZADO */}
        <span className="text-[10px] uppercase tracking-[0.4em] text-[#d4a373]">
          Mesa de Regalos
        </span>
        <h2 className="text-4xl font-serif mt-4 mb-8">
          Nuestra lista de deseos
        </h2>
        
        <p className="font-serif italic leading-relaxed opacity-80 mb-16 max-w-lg mx-auto">
          "Lo más importante para nosotros es compartir este día contigo. Si deseas tener un detalle, hemos preparado esta selección para nuestro hogar."
        </p>

        {/* CONTENEDOR DE LA MESA */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Opción 1: Tienda Departamental */}
          <div className="bg-[#d4a373] p-10 rounded-sm shadow-xl flex flex-col items-center">
            <h3 className="text-[#fefae0] text-xl font-serif mb-6 uppercase tracking-widest">
              Liverpool
            </h3>
            <p className="text-[#fefae0]/80 mb-8 text-sm">Evento: #123456</p>
            <a href="#" className="px-8 py-3 border border-[#fefae0] text-[#fefae0] hover:bg-[#fefae0] hover:text-[#d4a373] transition-all uppercase text-xs tracking-widest">
              Ver lista
            </a>
          </div>

          <div className="bg-[#bc6c25] p-10 rounded-sm shadow-xl flex flex-col items-center">
            <h3 className="text-[#fefae0] text-xl font-serif mb-6 uppercase tracking-widest">
              Luna de Miel
            </h3>
            <p className="text-[#fefae0]/80 mb-8 text-sm">Contribución al viaje</p>
            <a href="#" className="px-8 py-3 border border-[#fefae0] text-[#fefae0] hover:bg-[#fefae0] hover:text-[#bc6c25] transition-all uppercase text-xs tracking-widest">
              Hacer regalo
            </a>
          </div>
        </div>

        <p className="mt-16 text-xs uppercase tracking-[0.2em] opacity-40">
          Tu cariño es nuestra mayor bendición
        </p>
      </div>
    </section>
  );
}