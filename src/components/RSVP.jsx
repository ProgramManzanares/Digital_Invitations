import { useState } from 'react';

export default function RSVP() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [guestData, setGuestData] = useState("");

  return (
    <section className="py-24 bg-[#1a2a3a] text-[#fefae0] flex flex-col items-center text-center px-6">
      <div className="max-w-2xl w-full border border-[#fefae0]/20 p-12 md:p-16 rounded-sm shadow-2xl">
        
        <span className="text-[10px] uppercase tracking-[0.4em] text-[#d4a373]">
          RSVP
        </span>
        <h2 className="text-4xl font-serif mt-4 mb-8">
          Tu presencia es un regalo
        </h2>
        
        <p className="font-serif italic leading-relaxed opacity-80 mb-12">
          "Nos encantaría que formaras parte de este nuevo comienzo. 
          Por favor, confírmanos tu asistencia antes del 15 de Noviembre."
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          {/* Botón que abre el modal */}
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex-1 border border-[#fefae0] py-4 uppercase tracking-[0.2em] text-sm hover:bg-[#fefae0] hover:text-[#1a2a3a] transition-all duration-300"
          >
            Confirmar asistencia
          </button>
          
          <button className="flex-1 border border-[#fefae0]/30 py-4 uppercase tracking-[0.2em] text-sm text-[#fefae0]/60 hover:border-[#fefae0] hover:text-[#fefae0] transition-all duration-300">
            No podré asistir
          </button>
        </div>

        <div className="mt-12 pt-8 border-t border-[#fefae0]/10">
          <p className="text-[10px] uppercase tracking-[0.2em] opacity-50">
            ¿Tienes alguna restricción alimenticia?
          </p>
          <a href="#" className="inline-block mt-2 text-[#d4a373] underline decoration-[#d4a373]/50 underline-offset-4 text-xs">
            Háznoslo saber aquí
          </a>
        </div>
      </div>

      {/* MODAL DE CONFIRMACIÓN */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-[#1a2a3a]/80 backdrop-blur-sm flex items-center justify-center p-6 z-50">
          <div className="bg-[#fefae0] text-[#1a2a3a] p-8 md:p-12 rounded-sm max-w-md w-full shadow-2xl border border-[#d4a373]">
            <h3 className="text-2xl font-serif mb-4">Detalles de asistencia</h3>
            <p className="text-sm mb-6 opacity-80">
              Puedes invitar hasta <strong>2 personas</strong> adicionales. Por favor, escribe los nombres completos de tus acompañantes aquí:
            </p>
            
            <textarea 
              className="w-full p-4 border border-[#1a2a3a]/20 bg-[#fefae0] mb-8 h-32 focus:outline-none focus:border-[#d4a373] transition-colors"
              placeholder="Ejemplo: Juan Pérez, María García"
              value={guestData}
              onChange={(e) => setGuestData(e.target.value)}
            />

            <div className="flex gap-4">
              <button 
                onClick={() => setIsModalOpen(false)}
                className="flex-1 py-3 bg-[#1a2a3a] text-[#fefae0] uppercase tracking-widest text-xs hover:bg-[#d4a373] transition-colors"
              >
                Enviar
              </button>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="flex-1 py-3 border border-[#1a2a3a] uppercase tracking-widest text-xs hover:bg-[#1a2a3a]/5 transition-colors"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}