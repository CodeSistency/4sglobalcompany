"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Droplets, HardHat, Settings, ShieldCheck, Zap, ChevronDown, Phone, Mail, MapPin, Activity, Wrench, Construction } from "lucide-react";
import Navbar from "@/components/Navbar";
import Link from "next/link";

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [heroMouse, setHeroMouse] = useState({ x: 0, y: 0 });
  const [statsMouse, setStatsMouse] = useState({ x: 0, y: 0 });
  const heroRef = useRef<HTMLElement>(null);
  const statsRef = useRef<HTMLElement>(null);
  const statsInView = useInView(statsRef, { once: true, amount: 0.3 });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleHeroMouseMove = (e: React.MouseEvent) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    setHeroMouse({ x, y });
  };

  const handleStatsMouseMove = (e: React.MouseEvent) => {
    if (!statsRef.current) return;
    const rect = statsRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    setStatsMouse({ x, y });
  };

  const services = [
    {
      title: "Instrumentación",
      icon: <Settings className="w-6 h-6" />,
      description: "Equipos de medición, monitoreo y control de alta precisión para optimizar operaciones.",
      color: "bg-blue-500/10 text-blue-500",
      delay: 0.1,
    },
    {
      title: "Bombas",
      icon: <Droplets className="w-6 h-6" />,
      description: "Soluciones de bombeo de grado industrial diseñadas para la máxima fiabilidad en condiciones extremas.",
      color: "bg-brand-500/10 text-brand-500",
      delay: 0.2,
    },
    {
      title: "Equipos para pozos",
      icon: <HardHat className="w-6 h-6" />,
      description: "Herramientas y maquinaria especializada para el desarrollo y mantenimiento de pozos petroleros.",
      color: "bg-emerald-500/10 text-emerald-500",
      delay: 0.3,
    },
    {
      title: "Insumos eléctricos",
      icon: <Zap className="w-6 h-6" />,
      description: "Componentes y sistemas de distribución eléctrica robustos para entornos industriales hostiles.",
      color: "bg-amber-500/10 text-amber-500",
      delay: 0.4,
    },
    {
      title: "Protección Personal",
      icon: <ShieldCheck className="w-6 h-6" />,
      description: "EPP especializado que garantiza la seguridad e integridad de su fuerza laboral.",
      color: "bg-rose-500/10 text-rose-500",
      delay: 0.5,
    },
  ];

  return (
    <div className="min-h-screen bg-background-dark text-white selection:bg-brand-500 selection:text-white">
      {/* Navigation */}
      <Navbar scrolled={scrolled} />

      {/* Interactive Hero Section */}
      <section
        id="inicio"
        ref={heroRef}
        onMouseMove={handleHeroMouseMove}
        className="relative min-h-screen flex flex-col justify-center pt-24 pb-12 overflow-hidden"
      >
        <motion.div
          animate={{ x: heroMouse.x * 30, y: heroMouse.y * 30 }}
          transition={{ type: "spring", stiffness: 50, damping: 20 }}
          className="absolute inset-0 pointer-events-none z-10 hidden md:block"
          style={{
            background: `radial-gradient(circle 800px at calc(50% + ${heroMouse.x * 100}px) calc(50% + ${heroMouse.y * 100}px), rgba(255, 145, 10, 0.15), transparent 70%)`,
          }}
        />

        {/* Background Image with Parallax */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-background-dark/95 via-background-dark/40 to-background-dark z-10 pointer-events-none"></div>
          <motion.img
            animate={{
              x: heroMouse.x * -20,
              y: heroMouse.y * -20,
              scale: 1.05
            }}
            transition={{ type: "spring", stiffness: 70, damping: 30 }}
            src="/hero-bg.png"
            alt="Oil Rig Sunset"
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* Floating Oil Drops Particles (Interactive) */}
        <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              initial={{
                opacity: 0,
                y: "120vh",
                x: `${Math.random() * 100}vw`,
                scale: Math.random() * 0.5 + 0.3
              }}
              animate={{
                opacity: [0, 0.8, 0],
                y: "-20vh",
                x: `calc(${Math.random() * 100}vw + ${heroMouse.x * (Math.random() * 80 + 20)}px)`
              }}
              transition={{
                duration: Math.random() * 10 + 10,
                repeat: Infinity,
                ease: "linear",
                delay: Math.random() * 10
              }}
              className="absolute w-[3px] h-4 rounded-full bg-gradient-to-b from-brand-300 to-transparent blur-[1px]"
              style={{ boxShadow: "0 0 10px rgba(255, 145, 10, 0.4)" }}
            />
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-30 flex flex-col items-start md:items-center md:text-center mt-12 md:mt-24 w-full">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-black/40 border border-brand-500/30 backdrop-blur-md mb-8 shadow-[0_0_20px_rgba(255,145,10,0.2)]"
          >
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-brand-500"></span>
            </span>
            <span className="text-xs font-bold tracking-widest text-brand-100 uppercase">Proveedor Industrial Petrolero</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter mb-6 max-w-5xl leading-[1.05]"
          >
            Somos <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-300 via-brand-500 to-brand-700">tú proveedor confiable</span> para el sector.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-2xl text-white/80 max-w-3xl mb-12 font-medium"
          >
            Operador de servicios logísticos y de suministro de referencia en Venezuela, sosteniendo la operación de nuestros clientes sin interrupciones.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 w-full justify-start md:justify-center"
          >
            <Link href="/productos" className="group h-14 px-8 inline-flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-500 text-white rounded-full font-bold text-lg transition-all shadow-[0_0_40px_-10px_rgba(255,145,10,0.8)] focus:ring-4 ring-brand-500/50">
              Explorar Servicios
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a href="#contacto" className="h-14 px-8 inline-flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 border border-white/20 backdrop-blur-md transition-colors font-bold text-lg">
              Contactar Asesor
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 hidden md:flex flex-col items-center gap-2 text-white/60 hover:text-white transition-colors cursor-pointer"
        >
          <span className="text-xs uppercase tracking-widest font-bold">Descubre Más</span>
          <ChevronDown className="w-6 h-6 animate-bounce text-brand-500" />
        </motion.div>
      </section>

      {/* About Us (Misión & Visión) */}
      <section id="quienes-somos" className="py-24 relative z-20 bg-background-dark border-t border-white/10">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-brand-500/50 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">

            {/* Misión Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              whileHover={{ y: -5 }}
              className="group relative p-8 md:p-12 rounded-3xl bg-surface-dark border border-brand-500/20 shadow-[0_0_30px_rgba(255,145,10,0.05)] overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-500/10 blur-3xl rounded-full group-hover:bg-brand-500/20 transition-all"></div>
              <div className="mb-6 inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-brand-500/20 text-brand-400 border border-brand-500/30 shadow-inner">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
              </div>
              <h3 className="text-3xl font-black mb-4">Nuestra Misión</h3>
              <p className="text-white/70 text-lg leading-relaxed">
                Crear valor tangible para los sectores petrolero, petroquímico e industrial, garantizando un portafolio de productos de alta calidad mediante una gestíon efectiva de procesos y recursos.
              </p>
            </motion.div>

            {/* Visión Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              whileHover={{ y: -5 }}
              className="group relative p-8 md:p-12 rounded-3xl bg-gradient-to-b from-brand-900/30 to-surface-dark border border-brand-500/20 shadow-[0_0_30px_rgba(255,145,10,0.05)] overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-500/10 blur-3xl rounded-full group-hover:bg-brand-500/20 transition-all"></div>
              <div className="mb-6 inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-white/10 text-brand-300 border border-white/20 shadow-inner">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /><path d="M2 12h20" /></svg>
              </div>
              <h3 className="text-3xl font-black mb-4">Nuestra Visión</h3>
              <p className="text-white/70 text-lg leading-relaxed">
                Consolidarnos como el operador de servicios logísticos y de suministro de referencia en Venezuela, sosteniendo la operación de nuestros clientes sin interrupciones.
              </p>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Products and Services */}
      <section id="servicios" className="py-24 lg:py-32 relative bg-surface-dark/50">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-24 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-6">Productos y Servicios</h2>
              <p className="text-white/60 text-lg md:text-xl font-medium">
                Ofrecemos un portafolio integral diseñado para cubrir las exigencias técnicas y operativas del sector industrial y petrolero.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: service.delay }}
                className="group p-8 rounded-3xl bg-surface-hover hover:bg-surface-dark border border-white/5 hover:border-brand-500/50 transition-all duration-300 relative overflow-hidden shadow-lg hover:shadow-[0_0_30px_rgba(255,145,10,0.15)]"
              >
                <div className="absolute top-0 left-0 w-1 h-0 bg-brand-500 group-hover:h-full transition-all duration-300 ease-out"></div>
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-500 group-hover:scale-110 ${service.color} border border-current shadow-inner`}>
                  {service.icon}
                </div>
                <h4 className="text-2xl font-bold mb-3">{service.title}</h4>
                <p className="text-white/60 text-base leading-relaxed mb-6 group-hover:text-white/80 transition-colors">
                  {service.description}
                </p>
                <div className="absolute bottom-8 right-8 opacity-0 translate-y-4 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <div className="w-10 h-10 rounded-full bg-brand-500/20 flex items-center justify-center border border-brand-500/50">
                    <ArrowRight className="w-5 h-5 text-brand-400" />
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Call to action card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="p-8 rounded-3xl bg-gradient-to-br from-brand-600 to-brand-800 text-white border border-brand-500 relative overflow-hidden flex flex-col justify-center shadow-[0_0_40px_rgba(255,145,10,0.3)]"
            >
              <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-brand-400 rounded-full blur-3xl opacity-40 mix-blend-screen animate-pulse"></div>
              <h4 className="text-3xl font-black mb-3 relative z-10">¿Busca otra solución?</h4>
              <p className="text-white/90 text-lg mb-8 relative z-10 font-medium">Nuestro equipo está listo para ofrecer soluciones y presupuestos a la medida para su operación.</p>
              <Link href="/procura" className="inline-flex items-center justify-between w-full p-4 rounded-xl bg-black/20 hover:bg-black/40 border border-white/20 font-bold text-lg transition-all relative z-10 group">
                Contactar Ventas
                <div className="p-2 bg-white text-brand-600 rounded-lg group-hover:scale-110 transition-transform">
                  <ArrowRight className="w-5 h-5" />
                </div>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* NEW: Elevated Operations / Impact Section with Animated Pump Jack + Workers */}
      <section
        id="operaciones"
        ref={statsRef}
        onMouseMove={handleStatsMouseMove}
        className="py-24 lg:py-32 relative bg-surface-dark border-y border-brand-500/20 overflow-hidden"
      >
        <div className="absolute inset-0 bg-[#060608] z-0"></div>
        {/* Glow behind the machinery */}
        <motion.div
          animate={{ opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-0 right-0 md:right-32 w-[600px] h-[600px] bg-brand-500/10 blur-[100px] rounded-full z-0"
        />

        {/* Interactive Holographic Machinery Diorama */}
        <div className="absolute bottom-0 right-0 md:right-10 z-10 pointer-events-none opacity-40 md:opacity-80 mix-blend-screen scale-[1.2] md:scale-[1.8] origin-bottom transform-gpu">
          <motion.svg
            width="400" height="300" viewBox="0 0 350 250" fill="none"
            className="text-brand-500 drop-shadow-[0_0_15px_rgba(255,145,10,0.6)]"
            animate={{
              x: statsMouse.x * -30,
              y: statsMouse.y * -15,
              rotateX: statsMouse.y * 10,
              rotateY: statsMouse.x * 10
            }}
            transition={{ type: "spring", stiffness: 40, damping: 20 }}
            style={{ perspective: 1000 }}
          >
            {/* Background grids / blueprints */}
            <path d="M 0 200 h 350" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1" strokeDasharray="4 4" />
            <path d="M 0 160 h 350" stroke="currentColor" strokeOpacity="0.1" strokeWidth="1" />

            {/* Pipeline System */}
            <path d="M 280 200 v -40 h 50" stroke="currentColor" strokeWidth="6" strokeOpacity="0.4" strokeLinejoin="round" />
            <circle cx="280" cy="160" r="4" fill="currentColor" opacity="0.8" />
            <motion.path
              d="M 280 200 v -40 h 50" stroke="#ffca71" strokeWidth="2" strokeDasharray="10 10" opacity="0.8"
              animate={{ strokeDashoffset: -20 }} transition={{ repeat: Infinity, ease: "linear", duration: 1 }}
            />

            {/* Pump Jack Base */}
            <path d="M70 200 h 160 l -25 -40 h -110 z" fill="currentColor" fillOpacity="0.05" stroke="currentColor" strokeWidth="3" />
            <path d="M100 160 L140 50 L180 160" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M120 105 h 40" stroke="currentColor" strokeWidth="3" />

            {/* Walking beam */}
            <motion.g
              animate={{ rotate: [-10, 10, -10] }}
              transition={{ duration: 4, ease: "easeInOut", repeat: Infinity }}
              style={{ originX: "140px", originY: "50px" }}
            >
              <path d="M50 50 h 135" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
              {/* Horsehead */}
              <path d="M50 50 q -25 0 -25 -30 q 5 40 25 40 z" fill="currentColor" />
              {/* Back counterweight pivot indicator */}
              <circle cx="185" cy="50" r="4" fill="currentColor" />

              {/* Wire pulling rod down */}
              <path
                d="M 28 55 V 200"
                stroke="currentColor" strokeWidth="3" strokeOpacity="0.8"
              />
            </motion.g>

            {/* Rotating Crank System */}
            <motion.g
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 4, ease: "linear", repeat: Infinity }}
              style={{ originX: "185px", originY: "145px" }}
            >
              <circle cx="185" cy="145" r="16" stroke="currentColor" strokeWidth="4" fill="currentColor" fillOpacity="0.1" />
              <line x1="185" y1="145" x2="201" y2="145" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
              <circle cx="201" cy="145" r="3" fill="#060608" />
            </motion.g>

            {/* Moving Rod into ground */}
            <motion.line
              x1="28" y1="200" x2="28" y2="250"
              stroke="#ffad33" strokeWidth="6" strokeLinecap="round"
              animate={{ opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              style={{ filter: "drop-shadow(0 0 5px rgba(255,145,10,0.8))" }}
            />

            {/* Glowing extraction particles rising up */}
            <motion.circle cx="28" cy="230" r="2" fill="#fff"
              animate={{ cy: [240, 200], opacity: [0, 1, 0] }}
              transition={{ repeat: Infinity, duration: 1, delay: 0 }}
            />
            <motion.circle cx="28" cy="230" r="2" fill="#fff"
              animate={{ cy: [240, 200], opacity: [0, 1, 0] }}
              transition={{ repeat: Infinity, duration: 1, delay: 0.5 }}
            />

            {/* THE WORKER (Stick Figure) */}
            {/* Engineer checking the pipeline */}
            <g transform="translate(240, 160)" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
              {/* Hard hat */}
              <path d="M -6 -10 a 6 6 0 0 1 12 0 z" fill="#ffca71" stroke="none" />
              {/* Head */}
              <circle cx="0" cy="-6" r="4" fill="none" />
              {/* Body */}
              <line x1="0" y1="-2" x2="0" y2="18" />
              {/* Legs */}
              <line x1="0" y1="18" x2="-6" y2="40" />
              <line x1="0" y1="18" x2="8" y2="40" />
              {/* Arms (holding a tool) */}
              <motion.g
                animate={{ rotate: [-10, 20, -10] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                style={{ originX: "0px", originY: "0px" }}
              >
                <line x1="0" y1="2" x2="12" y2="8" />
                <line x1="12" y1="8" x2="18" y2="5" strokeWidth="2" stroke="#ffad33" /> {/* Wrench */}
              </motion.g>
              <line x1="0" y1="2" x2="-6" y2="12" /> {/* Left arm resting */}
            </g>

            {/* Sub-worker 2 (Welding / working on ground) */}
            <g transform="translate(50, 185)" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="M -4 -8 a 4 4 0 0 1 8 0 z" fill="#ffca71" stroke="none" />
              <circle cx="0" cy="-5" r="3" fill="none" />
              <line x1="0" y1="-2" x2="10" y2="8" /> {/* Bending over body */}
              <line x1="10" y1="8" x2="5" y2="15" /> {/* Leg kneeling */}
              <line x1="10" y1="8" x2="16" y2="15" /> {/* Leg extended */}
              {/* Arm welding */}
              <motion.g
                animate={{ rotate: [-5, 5, -5] }}
                transition={{ duration: 0.2, repeat: Infinity }}
                style={{ originX: "0px", originY: "0px" }}
              >
                <line x1="5" y1="3" x2="0" y2="10" />
                {/* Welding Sparks */}
                <motion.circle cx="-2" cy="12" r="1.5" fill="#fff" stroke="none"
                  animate={{ opacity: [0, 1, 0], scale: [0.5, 1.5, 0] }}
                  transition={{ duration: 0.1, repeat: Infinity }}
                />
              </motion.g>
            </g>

          </motion.svg>
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-20 flex flex-col lg:flex-row items-center justify-between gap-16">
          <div className="lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative p-8 md:p-10 rounded-3xl bg-surface-dark/40 border border-brand-500/20 backdrop-blur-xl shadow-[0_0_30px_rgba(255,145,10,0.05)]"
            >
              <div className="absolute top-0 right-0 p-6 opacity-20">
                <Wrench className="w-24 h-24 text-brand-500" />
              </div>

              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-brand-500/30 mb-8 bg-brand-500/10 shadow-[0_0_10px_rgba(255,145,10,0.2)]">
                <Activity className="w-4 h-4 text-brand-500 animate-pulse" />
                <span className="text-xs font-bold tracking-widest text-brand-300 uppercase">Impacto Operacional Directo</span>
              </div>

              <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-6">Mantenemos la industria <span className="text-brand-500">en movimiento.</span></h2>
              <p className="text-white/70 text-lg font-medium mb-12">
                Garantizamos que el flujo de trabajo de la industria petrolera nacional continúe a su máxima capacidad respaldando logísticamente a las empresas de mayor exigencia.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-10">
                <div>
                  <div className="flex items-baseline gap-1 mb-2">
                    <div className="text-5xl font-black text-white mix-blend-screen drop-shadow-[0_0_10px_rgba(255,145,10,0.8)]">
                      {statsInView ? <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.2 }}>99<span className="text-3xl text-brand-500">%</span></motion.span> : "0%"}
                    </div>
                  </div>
                  <div className="w-10 h-1 bg-brand-500 rounded-full mb-3"></div>
                  <div className="text-white/60 font-semibold text-sm uppercase tracking-wide">Cumplimiento logístico de entregas.</div>
                </div>

                <div>
                  <div className="flex items-baseline gap-1 mb-2">
                    <div className="text-5xl font-black text-white mix-blend-screen drop-shadow-[0_0_10px_rgba(255,145,10,0.8)]">
                      {statsInView ? <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.4 }}>24<span className="text-3xl text-brand-500">/7</span></motion.span> : "0/0"}
                    </div>
                  </div>
                  <div className="w-10 h-1 bg-brand-500 rounded-full mb-3"></div>
                  <div className="text-white/60 font-semibold text-sm uppercase tracking-wide">Soporte logístico garantizado.</div>
                </div>

                <div>
                  <div className="flex items-baseline gap-1 mb-2">
                    <div className="text-5xl font-black text-white mix-blend-screen drop-shadow-[0_0_10px_rgba(255,145,10,0.8)]">
                      {statsInView ? <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.6 }}><span className="text-3xl text-brand-500">+</span>500</motion.span> : "0"}
                    </div>
                  </div>
                  <div className="w-10 h-1 bg-brand-500 rounded-full mb-3"></div>
                  <div className="text-white/60 font-semibold text-sm uppercase tracking-wide">Equipos operativos entregados.</div>
                </div>

                <div>
                  <div className="flex items-baseline gap-1 mb-2">
                    <div className="text-5xl font-black text-white mix-blend-screen drop-shadow-[0_0_10px_rgba(255,145,10,0.8)]">
                      {statsInView ? <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.8 }}><span className="text-3xl text-brand-500">+</span>10</motion.span> : "0"}
                    </div>
                  </div>
                  <div className="w-10 h-1 bg-brand-500 rounded-full mb-3"></div>
                  <div className="text-white/60 font-semibold text-sm uppercase tracking-wide">Años de experiencia sólida.</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Simple CTA / Footer */}
      <footer id="contacto" className="relative pt-24 pb-12 border-t border-brand-500/20 overflow-hidden bg-background-dark">
        <div className="absolute inset-0 bg-brand-900/10 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-10 h-10 rounded-full bg-brand-500 flex items-center justify-center">
                  <span className="text-lg font-bold italic tracking-tighter text-white">4S</span>
                </div>
                <span className="text-2xl font-bold tracking-tight">GLOBAL<span className="text-white/60 font-medium text-lg ml-1">COMPANY</span></span>
              </div>
              <p className="text-white/70 max-w-sm mb-6 text-lg font-medium">
                Suministros y herramientas petroleras ininterrumpidas.
              </p>
            </div>

            <div>
              <h4 className="font-bold text-xl mb-6 text-brand-400">Contacto</h4>
              <ul className="space-y-4 font-medium">
                <li>
                  <a href="#" className="flex items-center gap-3 text-white/80 hover:text-brand-400 hover:translate-x-1 transition-all">
                    <div className="p-2 rounded-lg bg-surface-dark border border-white/10"><Phone className="w-4 h-4 text-brand-400" /></div>
                    <span>+58 (0212) 000-0000</span>
                  </a>
                </li>
                <li>
                  <a href="mailto:info@4sglobal.com" className="flex items-center gap-3 text-white/80 hover:text-brand-400 hover:translate-x-1 transition-all">
                    <div className="p-2 rounded-lg bg-surface-dark border border-white/10"><Mail className="w-4 h-4 text-brand-400" /></div>
                    <span>ventas@4sglobal.com</span>
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-xl mb-6 text-brand-400">Sede Principal</h4>
              <div className="flex items-start gap-3 text-white/80 font-medium">
                <div className="p-2 rounded-lg bg-surface-dark border border-white/10 flex-shrink-0">
                  <MapPin className="w-4 h-4 text-brand-400" />
                </div>
                <span>
                  Av. Principal Industrial,<br />Edificio 4S, Planta Baja.<br />
                  Caracas, Venezuela
                </span>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm font-medium text-white/40">
            <p>© {new Date().getFullYear()} GLOBAL 4S COMPANY, C.A. Todos los derechos reservados.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-brand-400 transition-colors">Términos</a>
              <a href="#" className="hover:text-brand-400 transition-colors">Privacidad</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
