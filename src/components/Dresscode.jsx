import DresscodeImg from "../assets/dresscode.png";

export default function Dresscode() {
  const palette = [
    { color: "#1a3328", label: "Verde Bosque" },
    { color: "#4a2c1f", label: "Terracota" },
    { color: "#1e333d", label: "Azul Profundo" },
    { color: "#6e7552", label: "Olivo" },
    { color: "#b9bd98", label: "Salvia" },
  ];

  return (
    <section className="py-24 bg-[#d4a373] text-[#fefae0]">
      <div className="max-w-6xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-16">
        
        {/* COLUMNA IZQUIERDA: IMAGEN  */}
        <div className="w-full lg:w-1/2">
          <div className="relative">
            {/* Marco decorativo sutil */}
            <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-[#fefae0]/30" />
            <img
              src={DresscodeImg}
              alt="Propuesta de vestimenta"
              className="w-full h-auto rounded-sm shadow-2xl grayscale-[20%]"
            />
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-2 border-r-2 border-[#fefae0]/30" />
          </div>
        </div>

        {/* COLUMNA DERECHA: INFORMACIÓN */}
        <div className="w-full lg:w-1/2 space-y-8">
          <div>
            <span className="text-[10px] uppercase tracking-[0.4em] opacity-60">Guía de Estilo</span>
            <h2 className="text-5xl font-serif mt-2">Dress Code</h2>
            <div className="w-20 h-[1px] bg-[#fefae0] mt-4" />
          </div>

          <p className="font-serif italic leading-relaxed opacity-90 text-lg">
            "Inspirados en la paleta de la tierra y los atardeceres, deseamos que te sientas parte del paisaje. Elige el tono que mejor refleje tu esencia."
          </p>

          {/* PALETA EN LISTA HORIZONTAL */}
          <div className="flex flex-wrap gap-4 pt-4">
            {palette.map((item, index) => (
              <div key={index} className="flex items-center gap-2 bg-[#fefae0]/10 py-2 px-3 rounded-full">
                <div 
                  className="w-4 h-4 rounded-full" 
                  style={{ backgroundColor: item.color }} 
                />
                <span className="text-xs uppercase tracking-widest">{item.label}</span>
              </div>
            ))}
          </div>

          <button className="inline-block border border-[#fefae0] px-8 py-3 text-sm uppercase tracking-[0.2em] hover:bg-[#fefae0] hover:text-[#d4a373] transition-all">
            Descargar guía de colores
          </button>
        </div>

      </div>
    </section>
  );
}