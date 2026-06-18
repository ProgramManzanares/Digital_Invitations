import fondoImg from "../assets/fondo.avif";

export default function Hero() {
  return (
    <section 
      className="h-screen flex flex-col justify-center items-center bg-cover bg-center text-white relative overflow-hidden"
      style={{ 
        backgroundColor: "#1a2a3a", 
        backgroundImage: `
          radial-gradient(1px 1px at 10% 5%, white, transparent),
          radial-gradient(1px 1px at 25% 15%, white, transparent),
          radial-gradient(1px 1px at 35% 8%, white, transparent),
          radial-gradient(2px 2px at 50% 12%, white, transparent),
          radial-gradient(1px 1px at 65% 5%, white, transparent),
          radial-gradient(1px 1px at 75% 20%, white, transparent),
          radial-gradient(2px 2px at 85% 10%, white, transparent),
          radial-gradient(1px 1px at 95% 15%, white, transparent),
          radial-gradient(2px 2px at 55% 12%, white, transparent),
          radial-gradient(1px 1px at 95% 5%, white, transparent),
          radial-gradient(1px 1px at 45% 20%, white, transparent),
          linear-gradient(rgba(26, 42, 58, 0.8), rgba(26, 42, 58, 0.8)),
          url(${fondoImg})
        `,
        backgroundBlendMode: "screen, screen, screen, screen, screen, screen, screen, screen, screen, screen, screen, overlay, overlay"
      }}
    >
      <h1 className="text-6xl font-serif italic text-yellow-500/90 drop-shadow-lg">
        Karina & Armando
      </h1>

      <p className="mt-6 text-2xl font-light tracking-[0.2em] text-white/90">
        Nuestra boda al estilo Sonorense !
      </p>

      <p className="mt-4 text-sm uppercase tracking-[0.4em] text-white/70">
        27 Noviembre 2026
      </p>
    </section>
  );
}