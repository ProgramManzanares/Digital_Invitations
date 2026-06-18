import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import fondoImg from "../assets/fondo.avif";

export default function Envelope({ onOpen }) {
  const [opened, setOpened] = useState(false);

  const handleOpen = () => {
    if (opened) return;
    setOpened(true);
    setTimeout(() => { onOpen(); }, 2500);
  };

  return (
    <motion.div 
      className="h-screen flex items-center justify-center relative overflow-hidden transition-colors duration-1000"
      animate={{ backgroundColor: opened ? "#1a2a3a" : "#d4a373" }} // Transición de color al abrir
    >
      <div 
        className="absolute inset-0 opacity-20 pointer-events-none bg-cover bg-center"
        style={{ backgroundImage: `url(${fondoImg})`, mixBlendMode: "overlay" }} 
      />

      <div className="relative w-[700px] h-[370px]" style={{ perspective: "2000px" }}>
        
        {/* 1. CARTA */}
        <motion.div
          animate={{ y: opened ? -190 : 0 }}
          transition={{ type: "spring", stiffness: 60, damping: 15 }}
          className="absolute left-[10%] bottom-[20px] w-[80%] h-[220px] bg-[#fefae0] shadow-2xl border border-[#d4a373]/30 flex flex-col items-center justify-center font-serif text-[#606c38]"
          style={{ zIndex: opened ? 100 : 1 }} 
        >
          <div className="absolute inset-4 border border-[#d4a373]/20"></div>
          <p className="text-[10px] uppercase tracking-[0.5em] opacity-70">Nuestra boda</p>
          <h2 className="text-4xl mt-3 font-bold italic bg-gradient-to-r from-[#b8860b] to-[#a0571b] bg-clip-text text-transparent">
            Karina & Armando
          </h2>
          <div className="w-16 h-[1px] bg-[#d4a373] my-4"></div>
          <p className="text-[10px] uppercase tracking-[0.3em]">27 de noviembre de  2026 | Hermosillo, Sonora</p>
        </motion.div>

        <div className="absolute bottom-0 w-full h-[280px] bg-[#bc6c25] z-10" />
        <div className="absolute bottom-0 left-0 w-1/2 h-[250px] z-10 bg-[#a0571b] [clip-path:polygon(0_0,100%_100%,0_100%)]" />
        <div className="absolute bottom-0 right-0 w-1/2 h-[250px] z-10 bg-[#a0571b] [clip-path:polygon(100%_0,100%_100%,0_100%)]" />
        <div className="absolute bottom-0 w-full h-[250px] z-20 bg-[#bc6c25] [clip-path:polygon(0_0,50%_70%,100%_0,100%_100%,0_100%)]" />

        {/* 3. TAPA */}
        <motion.div
          animate={{ rotateX: opened ? -180 : 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          style={{ transformOrigin: "top center", zIndex: opened ? 5 : 40 }}
          className="absolute left-0 bottom-[98px] w-full h-[180px]"
        >
          <div className="w-full h-full bg-[#d68c45] [clip-path:polygon(0_0,100%_0,50%_100%)]" />
        </motion.div>

        <div className="absolute top-[230px] w-full flex justify-center z-50">
          <motion.div
            onClick={handleOpen}
            animate={{ scale: opened ? 0 : 1, opacity: opened ? 0 : 1 }}
            className="w-16 h-16 rounded-full bg-[#606c38] border-2 border-[#a7c957] shadow-xl flex items-center justify-center cursor-pointer hover:scale-105"
          >
            <span className="text-[#a7c957] text-2xl">🌵</span>
          </motion.div>
        </div>

        <AnimatePresence>
          {opened && (
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }}
              className="absolute inset-0 pointer-events-none"
            >
              <div className="absolute top-10 left-20 w-1 h-1 bg-white rounded-full animate-pulse" />
              <div className="absolute top-20 right-40 w-1 h-1 bg-white rounded-full animate-pulse delay-500" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}