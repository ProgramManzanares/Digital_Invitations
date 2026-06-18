export default function Itinerary() {
  const events = [
    { time: "17:00", title: "Ceremonia Religiosa", desc: "El inicio de nuestra unión" },
    { time: "19:00", title: "Cóctel de Bienvenida", desc: "Brindis bajo las estrellas" },
    { time: "20:30", title: "Cena de Gala", desc: "Culinaria y deleite" },
    { time: "22:00", title: "Gran Apertura", desc: "La fiesta comienza" },
  ];

  return (
    <section className="py-24 bg-[#1a2a3a] flex flex-col items-center overflow-hidden">
      <div className="mb-20 text-center">
        <p className="text-[#d4a373] tracking-[0.4em] uppercase text-[10px] mb-2">Momento a momento</p>
        <h2 className="text-4xl font-serif text-[#fefae0]">Itinerario</h2>
      </div>

      <div className="relative w-full max-w-sm px-6">
        <svg className="absolute left-[10px] top-0 h-full w-[30px] z-0 animate-pulse" viewBox="0 0 30 400" preserveAspectRatio="none">
          <path 
            d="M 15 0 Q -5 100 15 200 T 15 400" 
            fill="none" 
            stroke="#d4a373" 
            strokeWidth="1" 
            strokeDasharray="6 6" 
          />
        </svg>

        <div className="space-y-24 relative z-10">
          {events.map((event, index) => (
            <div key={index} className="flex items-center group">
              {/* Nodo Brillante con destello (animate-ping en el centro) */}
              <div className="w-5 h-5 rounded-full border border-[#d4a373] bg-[#1a2a3a] flex items-center justify-center shrink-0 shadow-[0_0_10px_rgba(212,163,115,0.5)]">
                <div className="w-2 h-2 bg-[#d4a373] rounded-full animate-ping" />
              </div>
              
              <div className="ml-8">
                <span className="text-[#d4a373] font-mono text-sm tracking-widest">{event.time}</span>
                <h3 className="text-2xl text-[#fefae0] font-serif mt-1">{event.title}</h3>
                <p className="text-[#fefae0]/70 text-[10px] uppercase tracking-[0.2em] mt-1">{event.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}