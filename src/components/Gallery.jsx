import { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import personajes1 from "../assets/personajes.avif";
import personajes2 from "../assets/personajes2.avif";
import personajes3 from "../assets/personajes3.avif";

export default function Gallery() {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [index, setIndex] = useState(0);

  const slides = [
    { img: personajes1, text: "Nuestra primera cita bajo el cielo de Sonora." },
    { img: personajes2, text: "El día en que decidimos caminar juntos para siempre." },
    { img: personajes3, text: "Construyendo nuestro futuro, paso a paso." }
  ];

  const toggleMusic = () => {
    if (!audioRef.current) return;
    playing ? audioRef.current.pause() : audioRef.current.play().catch(e => console.log(e));
    setPlaying(!playing);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden bg-black">
      <audio ref={audioRef} src="/music/thinking-out-loud.mp3" loop />

      {/* IMAGEN DE FONDO (Pantalla Completa) */}
      <AnimatePresence mode="wait">
        <motion.img
          key={index}
          src={slides[index].img}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="absolute inset-0 w-full h-full object-cover"
        />
      </AnimatePresence>

      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

      <div className="absolute right-6 top-10 z-20">
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 flex flex-col items-center gap-4 border border-white/20">
          <button 
            onClick={toggleMusic} 
            className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center hover:scale-105 transition-transform"
          >
            {playing ? "⏸" : "▶"}
          </button>
          <div className="flex gap-1 h-10 items-center">
            {[1, 2, 3].map((i) => (
              <motion.div
                key={i}
                animate={playing ? { height: [5, 25, 10, 20, 5] } : { height: 5 }}
                transition={{ repeat: Infinity, duration: 0.8, delay: i * 0.1 }}
                className="w-1 bg-white rounded-full"
              />
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-20 w-full text-center z-10 px-6">
        <AnimatePresence mode="wait">
          <motion.p
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.8 }}
            className="text-white text-lg md:text-2xl font-serif italic drop-shadow-lg tracking-wide"
          >
            {slides[index].text}
          </motion.p>
        </AnimatePresence>
      </div>
    </section>
  );
}