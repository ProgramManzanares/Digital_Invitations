import { useEffect, useState } from "react";

export default function ElegantCountdown() {
  const targetDate = new Date("2026-11-27T00:00:00").getTime(); 

  const calculateTimeLeft = () => {
    const now = new Date().getTime();
    const diff = targetDate - now;

    if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };

    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
      minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
      seconds: Math.floor((diff % (1000 * 60)) / 1000) 
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000); 

    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <section className="py-16 bg-[#d4a373] text-[#fefae0] flex flex-col items-center">
      
      <div className="flex items-center gap-6 mb-12">
        <div className="h-[1px] w-24 bg-[#fefae0]/50" /> 
        <span className="text-xl font-light uppercase tracking-[0.2em]">Noviembre</span>
        <span className="text-6xl font-serif">27</span>
        <span className="text-xl font-light">2026</span>
        <div className="h-[1px] w-24 bg-[#fefae0]/50" />
      </div>

      <div className="bg-black/20 backdrop-blur-sm p-8 px-16 rounded-2xl flex gap-16 text-center min-w-[600px] justify-between">
        {[
          { label: "DÍAS", value: timeLeft.days },
          { label: "HORAS", value: timeLeft.hours },
          { label: "MINUTOS", value: timeLeft.minutes },
          { label: "SEG", value: timeLeft.seconds }, 
        ].map((item, index) => (
          <div key={index} className="flex flex-col items-center">
            <span className="text-5xl font-serif tabular-nums">{String(item.value).padStart(2, '0')}</span>
            <span className="text-[11px] tracking-[0.3em] opacity-80 mt-2">{item.label}</span>
          </div>
        ))}
      </div>

      <p className="mt-10 text-sm uppercase tracking-[0.3em] opacity-90">
        Para casarme con mi mejor amigo
      </p>
    </section>
  );
}