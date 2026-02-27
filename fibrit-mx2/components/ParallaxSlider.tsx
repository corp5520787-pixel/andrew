'use client';

import React, { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform, animate, useScroll } from 'framer-motion';
import { Play } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Layer {
  id: string;
  src: string;
  depth: number; // 0 to 1, higher is closer/faster
  initialX: number; // percentage
  initialY: number; // percentage
  width: number; // px
  rotation?: number;
  scale?: number;
}

interface SlideData {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  bg: string;
  layers: Layer[];
  accentColor: string;
}

const SLIDES: SlideData[] = [
  {
    id: 1,
    title: "INTERNET",
    subtitle: "ILIMITADO",
    description: "Navega a la velocidad de la luz con nuestra Fibra Óptica de última generación. Estabilidad y potencia para todos tus dispositivos.",
    bg: "https://olive-dragonfly-839549.hostingersite.com/wp-content/uploads/2026/02/fondo_base.png",
    accentColor: "#003399",
    layers: [
      { id: 'laptop', src: "https://olive-dragonfly-839549.hostingersite.com/wp-content/uploads/2026/02/laptop.png", depth: 0.15, initialX: 50, initialY: 48, width: 550 },
      { id: 'mascot', src: "https://olive-dragonfly-839549.hostingersite.com/wp-content/uploads/2026/02/mascota-recortada.png", depth: 0.3, initialX: 72, initialY: 72, width: 480 },
      { id: 'zoom', src: "https://olive-dragonfly-839549.hostingersite.com/wp-content/uploads/2026/02/icono-s1.png", depth: 0.5, initialX: 35, initialY: 22, width: 110, rotation: -5 },
      { id: 'folder1', src: "https://olive-dragonfly-839549.hostingersite.com/wp-content/uploads/2026/02/icono-s2.png", depth: 0.4, initialX: 48, initialY: 18, width: 90, rotation: 5 },
      { id: 'doc', src: "https://olive-dragonfly-839549.hostingersite.com/wp-content/uploads/2026/02/icono-s3.png", depth: 0.6, initialX: 58, initialY: 18, width: 80, rotation: -8 },
      { id: 'cloud1', src: "https://olive-dragonfly-839549.hostingersite.com/wp-content/uploads/2026/02/icono-s4.png", depth: 0.55, initialX: 68, initialY: 22, width: 100, rotation: 10 },
      { id: 'folder2', src: "https://olive-dragonfly-839549.hostingersite.com/wp-content/uploads/2026/02/icono-s5.png", depth: 0.35, initialX: 30, initialY: 40, width: 90, rotation: -12 },
      { id: 'cloud2', src: "https://olive-dragonfly-839549.hostingersite.com/wp-content/uploads/2026/02/icono-s6.png", depth: 0.45, initialX: 30, initialY: 55, width: 110, rotation: 15 },
      { id: 'folder3', src: "https://olive-dragonfly-839549.hostingersite.com/wp-content/uploads/2026/02/icono-s7.png", depth: 0.25, initialX: 72, initialY: 40, width: 100, rotation: -5 },
    ]
  },
  {
    id: 2,
    title: "+CANALES",
    subtitle: "+DIVERSIÓN",
    description: "Disfruta de tus series, películas y deportes favoritos en alta definición. Con Fibrit TV, la diversión nunca se detiene.",
    bg: "https://olive-dragonfly-839549.hostingersite.com/wp-content/uploads/2026/02/fondobase_s2.png",
    accentColor: "#FFCC00",
    layers: [
      { id: 'mascot3d', src: "https://olive-dragonfly-839549.hostingersite.com/wp-content/uploads/2026/02/mascotas2.png", depth: 0.3, initialX: 70, initialY: 78, width: 780 },
      { id: 'popcorn', src: "https://olive-dragonfly-839549.hostingersite.com/wp-content/uploads/2026/02/palomitas_s2.png", depth: 0.6, initialX: 48, initialY: 88, width: 700 },
    ]
  }
];

export default function ParallaxSlider() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth spring physics for parallax
  const springConfig = { damping: 25, stiffness: 150 };
  const smoothMouseX = useSpring(mouseX, springConfig);
  const smoothMouseY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const x = (clientX / window.innerWidth - 0.5) * 2; // -1 to 1
      const y = (clientY / window.innerHeight - 0.5) * 2; // -1 to 1
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div className="relative w-full">
      {/* Navigation Bar */}
      <nav className="fixed top-0 left-0 w-full z-[100] px-12 py-6 flex items-center justify-between backdrop-blur-sm bg-black/10">
        <div className="flex items-center gap-2">
          <img 
            src="https://olive-dragonfly-839549.hostingersite.com/wp-content/uploads/2026/02/LOGO.webp" 
            alt="Fibrit Logo" 
            className="h-12 w-auto"
          />
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-bold uppercase tracking-widest text-white/80">
          <a href="#" className="hover:text-white transition-colors">Internet</a>
          <a href="#" className="hover:text-white transition-colors">Televisión</a>
          <a href="#" className="hover:text-white transition-colors">Telefonía</a>
          <a href="#" className="hover:text-white transition-colors">Cobertura</a>
          <a href="#paquetes">
            <button className="bg-[#FFCC00] text-black px-6 py-2 rounded-full hover:scale-105 transition-transform uppercase">Contratar</button>
          </a>
        </div>
      </nav>

      {SLIDES.map((slide, index) => (
        <Section 
          key={slide.id} 
          slide={slide} 
          index={index}
          smoothMouseX={smoothMouseX}
          smoothMouseY={smoothMouseY}
        />
      ))}


      {/* Scroll Hint */}
      <div className="fixed bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40 z-50 pointer-events-none">
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-[1px] h-10 bg-white"
        />
      </div>
    </div>
  );
}

function Section({ slide, index, smoothMouseX, smoothMouseY }: { 
  slide: SlideData; 
  index: number;
  smoothMouseX: any;
  smoothMouseY: any;
}) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  // Background parallax transforms based on scroll
  const bgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.3, 1.1, 1.3]);
  const bgY = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);
  const bgBlur = useTransform(scrollYProgress, [0, 0.2, 0.5, 0.8, 1], [20, 0, 0, 0, 20]);
  
  // Mouse parallax transforms
  const mouseBgX = useTransform(smoothMouseX, [-1, 1], [15, -15]);
  const mouseBgY = useTransform(smoothMouseY, [-1, 1], [15, -15]);

  // Content tilt transforms
  const contentRotateX = useTransform(smoothMouseY, [-1, 1], [5, -5]);
  const contentRotateY = useTransform(smoothMouseX, [-1, 1], [-5, 5]);
  
  // Content scroll reveal
  const contentY = useTransform(scrollYProgress, [0, 0.5, 1], [100, 0, -100]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section 
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden section-snap"
    >
      {/* Background with scroll and mouse parallax */}
      <motion.div
        style={{
          backgroundImage: `url(${slide.bg})`,
          scale: bgScale,
          y: bgY,
          x: mouseBgX,
          filter: useTransform(bgBlur, (v) => `blur(${v}px)`)
        }}
        className="absolute inset-0 bg-cover bg-center bg-no-repeat brightness-[0.4]"
      />

      {/* Transition Flash Overlay */}
      <motion.div 
        style={{ 
          opacity: useTransform(scrollYProgress, [0, 0.1, 0.5, 0.9, 1], [0.5, 0, 0, 0, 0.5]),
          backgroundColor: slide.accentColor 
        }}
        className="absolute inset-0 z-[60] pointer-events-none mix-blend-overlay"
      />

      {/* Layers */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {slide.layers.map((layer) => (
          <ParallaxLayer
            key={layer.id}
            layer={layer}
            mouseX={smoothMouseX}
            mouseY={smoothMouseY}
            scrollYProgress={scrollYProgress}
          />
        ))}
      </div>

      {/* Content Overlay */}
      <div className="absolute inset-0 flex items-center px-12 md:px-24 pointer-events-none">
        <motion.div 
          style={{ 
            rotateX: contentRotateX, 
            rotateY: contentRotateY, 
            perspective: 1000,
            y: contentY,
            opacity: contentOpacity
          }}
          className="max-w-2xl pointer-events-auto"
        >
          <motion.div>
            <h1 className="text-7xl md:text-9xl font-display font-black leading-none tracking-tighter mb-2 text-white">
              {slide.title}
              <br />
              {slide.subtitle}
            </h1>
            <p className="text-lg md:text-xl opacity-70 max-w-lg mb-8 font-light leading-relaxed">
              {slide.description}
            </p>
            <a href="#paquetes">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group flex items-center gap-4 bg-[#FFCC00] text-black px-8 py-4 rounded-full font-bold transition-colors hover:bg-opacity-90"
              >
                VER PAQUETES
                <div className="w-10 h-10 rounded-full bg-black flex items-center justify-center text-white transition-transform group-hover:rotate-45">
                  <Play size={16} fill="currentColor" />
                </div>
              </motion.button>
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function ParallaxLayer({ layer, mouseX, mouseY, scrollYProgress }: { 
  layer: Layer; 
  mouseX: any; 
  mouseY: any;
  scrollYProgress: any;
}) {
  // Mouse Parallax
  const mouseParallaxX = useTransform(mouseX, [-1, 1], [layer.depth * -150, layer.depth * 150]);
  const mouseParallaxY = useTransform(mouseY, [-1, 1], [layer.depth * -150, layer.depth * 150]);
  
  // Scroll Parallax (The "Artistic" part - elements move at different speeds during scroll)
  const scrollParallaxY = useTransform(scrollYProgress, [0, 1], [layer.depth * 400, layer.depth * -400]);
  
  const floatY = useMotionValue(0);

  useEffect(() => {
    const controls = animate(floatY, [0, -15, 0], {
      duration: 4 + layer.depth * 2,
      repeat: Infinity,
      ease: "easeInOut",
      delay: Math.random() * 2
    });
    return () => controls.stop();
  }, [floatY, layer.depth]);

  const combinedY = useTransform([mouseParallaxY, floatY, scrollParallaxY], ([mY, fY, sY]) => 
    (mY as number) + (fY as number) + (sY as number)
  );

  const layerOpacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const layerScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, layer.scale || 1, 0.8]);

  return (
    <motion.div
      style={{
        position: 'absolute',
        left: `${layer.initialX}%`,
        top: `${layer.initialY}%`,
        x: mouseParallaxX,
        y: combinedY,
        opacity: layerOpacity,
        scale: layerScale,
        translateX: '-50%',
        translateY: '-50%',
        width: layer.width,
        rotate: layer.rotation || 0,
        zIndex: Math.round(layer.depth * 100),
      }}
    >
      <img
        src={layer.src}
        alt={layer.id}
        className="w-full h-auto drop-shadow-2xl select-none"
        draggable={false}
      />
    </motion.div>
  );
}

