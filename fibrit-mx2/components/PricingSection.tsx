'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { ChevronLeft, ChevronRight, Check, Zap, Shield, Globe } from 'lucide-react';

const PACKAGES = [
  {
    id: 1,
    megas: 50,
    price: 349,
    color: '#8E9299', // Gris
    features: ['Internet Ilimitado', 'Fibra Óptica', 'Soporte 24/7', 'Instalación Básica'],
    popular: false
  },
  {
    id: 2,
    megas: 100,
    price: 399,
    color: '#FFCC00', // Amarillo
    features: ['Internet Ilimitado', 'Fibra Óptica', 'Soporte 24/7', 'Instalación Básica', 'Ideal para 3-4 dispositivos'],
    popular: false
  },
  {
    id: 3,
    megas: 200,
    price: 499,
    color: '#7C3AED', // Purple (Violet 600)
    features: ['Internet Ilimitado', 'Fibra Óptica', 'Soporte Prioritario', 'Instalación Express', 'Ideal para Streaming 4K'],
    popular: true
  },
  {
    id: 4,
    megas: 300,
    price: 599,
    color: '#8E9299', // Gris
    features: ['Internet Ilimitado', 'Fibra Óptica', 'Soporte Prioritario', 'Instalación Express', 'Gaming sin Lag'],
    popular: false
  },
  {
    id: 5,
    megas: 500,
    price: 799,
    color: '#FFCC00', // Amarillo
    features: ['Internet Ilimitado', 'Fibra Óptica', 'Soporte VIP', 'Instalación Express', 'Múltiples dispositivos 4K'],
    popular: false
  },
  {
    id: 6,
    megas: 1000,
    price: 1199,
    color: '#003399', // Azul
    features: ['Internet Ilimitado', 'Fibra Óptica', 'Soporte VIP', 'Instalación Premium', 'Velocidad Máxima Giga'],
    popular: false
  }
];

export default function PricingSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsToShow, setItemsToShow] = useState(3);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) setItemsToShow(1);
      else if (window.innerWidth < 1024) setItemsToShow(2);
      else setItemsToShow(3);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        const nextIndex = prev + 1;
        return nextIndex > PACKAGES.length - itemsToShow ? 0 : nextIndex;
      });
    }, 3000); // Slide every 3 seconds

    return () => clearInterval(interval);
  }, [isPaused, itemsToShow]);

  const next = () => {
    setCurrentIndex((prev) => {
      const nextIndex = prev + 1;
      return nextIndex > PACKAGES.length - itemsToShow ? 0 : nextIndex;
    });
  };

  const prev = () => {
    setCurrentIndex((prev) => {
      const nextIndex = prev - 1;
      return nextIndex < 0 ? PACKAGES.length - itemsToShow : nextIndex;
    });
  };

  return (
    <section id="paquetes" className="relative min-h-screen w-full bg-[#003399] py-24 px-12 overflow-hidden flex flex-col items-center justify-center section-snap">
      {/* Background Accents - Deep Blue Theme */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-[#002266] blur-[150px] rounded-full opacity-50" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-[#FFCC00]/10 blur-[150px] rounded-full opacity-30" />
        {/* Animated Grid Lines */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      </div>

      <div className="max-w-7xl w-full relative z-10">
        <div className="text-center mb-16 relative">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-[#FFCC00] font-mono tracking-[0.3em] uppercase text-sm mb-4 block font-bold"
          >
            Nuestros Planes
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tighter"
          >
            MÁXIMA <span className="text-transparent" style={{ WebkitTextStroke: '1.5px white' }}>POTENCIA</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/70 text-lg max-w-2xl mx-auto"
          >
            Siente la velocidad real con nuestra tecnología de Fibra Óptica. Planes diseñados para volar.
          </motion.p>
        </div>

        <div 
          className="relative group"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Navigation Buttons */}
          <button 
            onClick={prev}
            disabled={currentIndex === 0}
            className={`absolute left-[-60px] top-1/2 -translate-y-1/2 w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white transition-all hover:bg-[#FFCC00] hover:text-black disabled:opacity-10 disabled:cursor-not-allowed z-50 hidden xl:flex`}
          >
            <ChevronLeft size={24} />
          </button>
          
          <button 
            onClick={next}
            disabled={currentIndex >= PACKAGES.length - itemsToShow}
            className={`absolute right-[-60px] top-1/2 -translate-y-1/2 w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white transition-all hover:bg-[#FFCC00] hover:text-black disabled:opacity-10 disabled:cursor-not-allowed z-50 hidden xl:flex`}
          >
            <ChevronRight size={24} />
          </button>

          {/* Cards Container */}
          <div className="overflow-hidden px-4">
            <motion.div 
              animate={{ x: `-${currentIndex * (100 / itemsToShow)}%` }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="flex gap-8"
            >
              {PACKAGES.map((pkg) => (
                <PricingCard key={pkg.id} pkg={pkg} />
              ))}
            </motion.div>
          </div>
          
          {/* Mobile/Tablet Dots */}
          <div className="flex justify-center gap-2 mt-12 xl:hidden">
            {Array.from({ length: PACKAGES.length - (itemsToShow - 1) }).map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                className={`w-2 h-2 rounded-full transition-all ${currentIndex === i ? 'w-8 bg-[#FFCC00]' : 'bg-white/20'}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function SpeedGauge({ value, color, isPopular }: { value: number; color: string; isPopular: boolean }) {
  // Map value to rotation (0 to 1000 -> -135 to 135 degrees)
  const rotation = (value / 1000) * 270 - 135;
  
  return (
    <div className="relative w-full aspect-square max-w-[200px] mx-auto mb-8">
      {/* Background Glow */}
      <div 
        className="absolute inset-8 rounded-full blur-3xl opacity-30 pointer-events-none"
        style={{ backgroundColor: isPopular ? '#fff' : color }}
      />
      
      <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
        <defs>
          <linearGradient id={`gaugeGradient-${value}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00E5FF" />
            <stop offset="50%" stopColor="#7C3AED" />
            <stop offset="100%" stopColor="#FFCC00" />
          </linearGradient>
          <filter id="glow-heavy" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Background Track */}
        <path
          d="M 21.72 78.28 A 40 40 0 1 1 78.28 78.28"
          fill="none"
          stroke={isPopular ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.05)"}
          strokeWidth="10"
          strokeLinecap="round"
        />

        {/* Progress Track */}
        <motion.path
          initial={{ pathLength: 0 }}
          animate={{ pathLength: value / 1000 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          d="M 21.72 78.28 A 40 40 0 1 1 78.28 78.28"
          fill="none"
          stroke={`url(#gaugeGradient-${value})`}
          strokeWidth="10"
          strokeLinecap="round"
          filter="url(#glow-heavy)"
        />

        {/* Ticks and Numbers */}
        {[0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100].map((tick) => {
          const angle = (tick / 100) * 270 - 225;
          const rad = (angle * Math.PI) / 180;
          
          const x1 = 50 + 32 * Math.cos(rad);
          const y1 = 50 + 32 * Math.sin(rad);
          const x2 = 50 + 38 * Math.cos(rad);
          const y2 = 50 + 38 * Math.sin(rad);
          
          const tx = 50 + 25 * Math.cos(rad);
          const ty = 50 + 25 * Math.sin(rad);
          
          return (
            <g key={tick}>
              <line
                x1={x1} y1={y1} x2={x2} y2={y2}
                stroke={isPopular ? "rgba(255,255,255,0.3)" : "rgba(0,0,0,0.2)"}
                strokeWidth="1"
              />
              {tick % 20 === 0 && (
                <text
                  x={tx} y={ty}
                  fontSize="5"
                  fontWeight="900"
                  textAnchor="middle"
                  alignmentBaseline="middle"
                  fill={isPopular ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.3)"}
                  className="font-mono"
                >
                  {tick * 10}
                </text>
              )}
            </g>
          );
        })}

        {/* Digital Speed Text inside SVG */}
        <text
          x="50" y="65"
          textAnchor="middle"
          className={`text-[12px] font-black tracking-tighter ${isPopular ? 'fill-white' : 'fill-slate-900'}`}
        >
          {value}
        </text>
        <text
          x="50" y="72"
          textAnchor="middle"
          className={`text-[3px] font-black uppercase tracking-[0.2em] ${isPopular ? 'fill-white/50' : 'fill-slate-400'}`}
        >
          Mbps Speed
        </text>

        {/* Needle - Moved after text to be on top */}
        <motion.g
          animate={{ rotate: rotation }}
          transition={{ type: "spring", stiffness: 60, damping: 12 }}
          style={{ transformOrigin: '50% 50%' }}
        >
          <path
            d="M 49 50 L 50 15 L 51 50 Z"
            fill={isPopular ? "#fff" : "#333"}
          />
          <circle cx="50" cy="50" r="5" fill={isPopular ? "#fff" : "#333"} />
          <circle cx="50" cy="50" r="1.5" fill={isPopular ? color : "#fff"} />
        </motion.g>
      </svg>
    </div>
  );
}

function PricingCard({ pkg }: { pkg: typeof PACKAGES[0] }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: "-100px" });
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [megasCount, setMegasCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    
    const duration = 2500;
    const steps = 60;
    const increment = pkg.megas / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= pkg.megas) {
        setMegasCount(pkg.megas);
        clearInterval(timer);
      } else {
        setMegasCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [isInView, pkg.megas]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    setRotateX((y - centerY) / 10);
    setRotateY((centerX - x) / 10);

    cardRef.current.style.setProperty('--mouse-x', `${(x / rect.width) * 100}%`);
    cardRef.current.style.setProperty('--mouse-y', `${(y / rect.height) * 100}%`);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  const isPopular = pkg.popular;

  return (
    <motion.div 
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={{ scale: isPopular ? 1.05 : 1.02 }}
      animate={isPopular ? {
        scale: [1, 1.03, 1],
        transition: { duration: 4, repeat: Infinity, ease: "easeInOut" }
      } : {}}
      style={{ 
        rotateX, 
        rotateY, 
        perspective: 1000,
        transformStyle: 'preserve-3d',
        boxShadow: isPopular 
          ? `0 30px 60px rgba(0,0,0,0.4)` 
          : `${rotateY * -1}px ${rotateX}px 50px rgba(0,0,0,0.2)`,
        backgroundColor: isPopular ? pkg.color : 'rgba(255,255,255,0.95)'
    }}
    className={`min-w-full md:min-w-[calc(50%-16px)] lg:min-w-[calc(33.333%-22px)] border ${isPopular ? 'border-white/30' : 'border-white/10'} rounded-[2.5rem] p-6 md:p-8 relative overflow-hidden group/card transition-all duration-500 backdrop-blur-xl flex flex-col`}
  >
    {/* Glow Effect */}
      <div 
        className="absolute inset-0 opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(circle at var(--mouse-x, 50%) var(--mouse-y, 50%), ${isPopular ? '#ffffff' : pkg.color}22 0%, transparent 70%)`
        }}
      />
      
      {/* Popular Badge */}
      {isPopular && (
        <div className="absolute top-6 right-6 bg-[#FFCC00] text-black text-[10px] font-bold px-4 py-1.5 rounded-full uppercase tracking-widest z-20 shadow-xl">
          RECOMENDADO
        </div>
      )}

      {/* Card Content */}
      <div style={{ transform: 'translateZ(100px)' }} className="relative z-10 flex flex-col flex-1">
        {/* Realistic Speed Gauge */}
        <SpeedGauge value={megasCount} color={pkg.color} isPopular={isPopular} />

        <div className="mb-8 text-center">
          <div className="flex items-baseline justify-center gap-1">
            <span className={`${isPopular ? 'text-white/60' : 'text-slate-400'} text-xl font-bold`}>$</span>
            <span className={`text-6xl font-black ${isPopular ? 'text-white' : 'text-slate-900'}`}>{pkg.price}</span>
            <span className={`${isPopular ? 'text-white/60' : 'text-slate-400'} text-sm font-bold uppercase`}>/mes</span>
          </div>
        </div>

        <div className="space-y-4 mb-10 flex-1">
          {pkg.features.map((feature, i) => (
            <div key={i} className={`flex items-center gap-3 text-sm font-medium ${isPopular ? 'text-white/90' : 'text-slate-600'}`}>
              <div className={`w-6 h-6 rounded-full flex items-center justify-center ${isPopular ? 'bg-white/20 text-[#FFCC00]' : 'bg-slate-100 text-[#003399]'}`}>
                <Check size={14} strokeWidth={4} />
              </div>
              {feature}
            </div>
          ))}
        </div>

        <button 
          className={`w-full py-4 rounded-2xl font-black transition-all flex items-center justify-center gap-3 group/btn relative overflow-hidden shadow-2xl tracking-widest bg-[#FFCC00] text-black mt-auto`}
        >
          <span className="relative z-10">CONTRATAR AHORA</span>
          <Zap size={18} className="relative z-10" fill="currentColor" />
          <div className="absolute inset-0 bg-white/30 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300" />
        </button>
      </div>

      {/* Decorative Background Elements */}
      <div 
        className={`absolute bottom-[-10%] right-[-10%] w-48 h-48 rounded-full blur-[80px] transition-opacity group-hover/card:opacity-50 ${isPopular ? 'bg-white/10 opacity-20' : 'opacity-10'}`}
        style={{ backgroundColor: isPopular ? undefined : pkg.color }}
      />
    </motion.div>
  );
}
