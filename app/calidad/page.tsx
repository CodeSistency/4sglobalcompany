"use client";

import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Navbar from "@/components/Navbar";
import { MapPin, Calendar, CheckCircle2, Factory } from "lucide-react";

export default function CalidadPage() {
    const { scrollYProgress } = useScroll();
    const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

    return (
        <div className="min-h-screen bg-background-dark text-white">
            <Navbar />

            {/* Hero Section */}
            <section className="relative h-[60vh] flex items-center justify-center overflow-hidden border-b border-brand-500/20">
                <motion.div style={{ opacity }} className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-gradient-to-b from-background-dark/80 to-background-dark z-10" />
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=2600&auto=format&fit=crop')] bg-cover bg-center opacity-30 grayscale" />
                </motion.div>

                <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-20 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-block p-1 rounded-full bg-brand-500/20 border border-brand-500/40 mb-6"
                    >
                        <span className="px-4 py-1 text-xs font-bold tracking-widest uppercase text-brand-400">Certificación Internacional</span>
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-5xl md:text-7xl font-black tracking-tighter mb-6"
                    >
                        Calidad, <span className="text-brand-500">Seguridad</span> y Ambiente.
                    </motion.h1>
                    <p className="text-white/60 text-xl max-w-2xl mx-auto italic">
                        "Donde la precisión se encuentra con la integridad operativa."
                    </p>
                </div>
            </section>

            <section className="py-24">
                <div className="max-w-7xl mx-auto px-6 md:px-12">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

                        {/* Certifications and Pillars */}
                        {[
                            {
                                title: "Protocolos HSE",
                                desc: "Estándares rigurosos de Salud, Seguridad y Medio Ambiente aplicados en cada despacho.",
                                icon: <CheckCircle2 className="w-8 h-8 text-brand-500" />
                            },
                            {
                                title: "ISO Compliance",
                                desc: "Procesos auditados bajo normas internacionales para asegurar la calidad de los insumos.",
                                icon: <Factory className="w-8 h-8 text-brand-500" />
                            },
                            {
                                title: "Logística Ética",
                                desc: "Trazabilidad completa de suministros desde el fabricante hasta el pozo de destino.",
                                icon: <Calendar className="w-8 h-8 text-brand-500" />
                            }
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="p-10 rounded-3xl bg-surface-dark border border-white/5 hover:border-brand-500/50 transition-all text-center"
                            >
                                <div className="mb-6 inline-block p-4 rounded-2xl bg-brand-500/10 mb-8 mx-auto">
                                    {item.icon}
                                </div>
                                <h3 className="text-2xl font-black mb-4 uppercase">{item.title}</h3>
                                <p className="text-white/60 leading-relaxed font-medium">
                                    {item.desc}
                                </p>
                            </motion.div>
                        ))}

                    </div>

                    <div className="mt-32 p-12 md:p-24 rounded-[40px] bg-brand-600 relative overflow-hidden">
                        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-brand-400 rounded-full blur-[100px] opacity-50" />
                        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12 text-center md:text-left">
                            <div>
                                <h2 className="text-4xl md:text-6xl font-black text-white mb-6">Compromiso con la Excelencia</h2>
                                <p className="text-white/80 text-xl font-medium max-w-xl">
                                    En 4S Global Company, no solo entregamos equipos; entregamos la tranquilidad de operar bajo los más altos estándares del mercado petrolero.
                                </p>
                            </div>
                            <button className="bg-white text-brand-700 px-10 py-5 rounded-full font-bold text-lg hover:bg-white/90 transition-all shadow-xl">
                                Ver Certificados
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
