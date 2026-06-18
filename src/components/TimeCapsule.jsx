import { useState } from 'react';
import fondoImg from "../assets/fondo.avif";

export default function TimeCapsule() {
  const [sent, setSent] = useState(false);

  return (
    <section className="relative py-24 px-6 overflow-hidden bg-[#0f172a]">
     
      <div 
        className="absolute inset-0 opacity-40"
        style={{ 
          backgroundImage: `url(${fondoImg})`, 
          backgroundSize: 'cover', 
          backgroundPosition: 'center' 
        }}
      />
      <div className="absolute inset-0 bg-[#0f172a]/90" />

      <div className="relative z-10 max-w-lg mx-auto text-center">
        <h2 className="text-4xl font-serif text-[#fefae0] mb-6">Cápsula del Tiempo</h2>
        <p className="text-[#fefae0]/70 italic mb-12">
          "Deja un mensaje para nuestro primer aniversario. Tu consejo quedará guardado en nuestra cápsula estelar."
        </p>

        {!sent ? (
          <div className="bg-[#1e3a8a]/20 backdrop-blur-xl p-8 rounded-2xl border border-white/10 shadow-[0_8px_32px_0_rgba(31,38,135,0.37)]">
            <textarea 
              className="w-full h-32 bg-white/5 border border-white/10 p-4 text-[#fefae0] rounded-xl focus:outline-none focus:border-[#d4a373] placeholder-[#fefae0]/40 transition-all"
              placeholder="Escribe tu consejo aquí..."
            />
            <button 
              onClick={() => setSent(true)}
              className="mt-6 w-full py-3 bg-[#d4a373]/20 border border-[#d4a373] text-[#fefae0] uppercase tracking-widest hover:bg-[#d4a373] hover:text-[#0f172a] transition-all duration-300 rounded-lg"
            >
              Guardar en la cápsula
            </button>
          </div>
        ) : (
       
          <div className="mx-auto w-48 h-48 rounded-full bg-gradient-to-br from-[#ffffff] via-[#fefae0] to-[#d4a373] shadow-[0_0_80px_rgba(255,255,255,0.6)] flex flex-col items-center justify-center animate-[drop-bounce_1.2s_ease-out_forwards] border-4 border-white/20">
            <style>{`
              @keyframes drop-bounce {
                0% { transform: translateY(-300px); opacity: 0; }
                60% { transform: translateY(20px); opacity: 1; }
                80% { transform: translateY(-15px); }
                100% { transform: translateY(0); }
              }
            `}</style>
            <span className="text-5xl mb-1">.</span>
            <p className="text-[#0f172a] font-serif font-bold text-xs uppercase tracking-widest">
              Guardado
            </p>
          </div>
        )}
      </div>
    </section>
  );
}