"use client";

import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Navbar from "@/components/Navbar";
import { ArrowUpRight, MapPin, Drill, HardHat } from "lucide-react";

const projects = [
    {
        title: "Mantenimiento Preventivo Pozo B-45",
        location: "Anzoátegui, Venezuela",
        type: "Suministro Técnico",
        image: "https://images.unsplash.com/photo-1544256718-3bcf237f3974?q=80&w=2600&auto=format&fit=crop",
        desc: "Entrega e instalación de sistemas de bombeo de alta presión para la reactivación de flujo nominal."
    },
    {
        title: "Automatización Refinería El Palito",
        location: "Carabobo, Venezuela",
        type: "Instrumentación",
        image: "https://images.unsplash.com/photo-1542281286-9e0a16bb7366?q=80&w=2600&auto=format&fit=crop",
        desc: "Implementación de transmisores de presión y nivel con redundancia inalámbrica para control central."
    },
    {
        title: "Dotación Integral HSE Puerto La Cruz",
        location: "Anzoátegui, Venezuela",
        type: "Seguridad Industrial",
        image: "https://images.unsplash.com/photo-1579546087541-15570076a520?q=80&w=2600&auto=format&fit=crop",
        desc: "Suministro de EPP nivel A y sistemas de respiración autónoma para personal de mantenimiento de tanques."
    }
];

export default function ProyectosPage() {
    const { scrollYProgress } = useScroll();
    const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);

    return (
        <div className="min-h-screen bg-background-dark text-white">
            <Navbar />

            <main className="pt-32 pb-24">
                <div className="max-w-7xl mx-auto px-6 md:px-12">
                    <div className="flex flex-col md:flex-row items-end justify-between gap-8 mb-24">
                        <div className="max-w-2xl">
                            <motion.h1
                                initial={{ opacity: 0, x: -30 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="text-6xl md:text-8xl font-black uppercase tracking-tighter mb-8"
                            >
                                Proyectos <span className="text-brand-500">Activos.</span>
                            </motion.h1>
                            <p className="text-white/60 text-xl font-medium">
                                Explora el historial operativo y el alcance nacional de nuestras soluciones en campo.
                            </p>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="text-center p-6 border border-white/10 rounded-3xl bg-surface-dark">
                                <div className="text-3xl font-black text-brand-500 mb-1">24</div>
                                <div className="text-[10px] uppercase font-bold tracking-widest text-white/40">Estados Cubiertos</div>
                            </div>
                            <div className="text-center p-6 border border-white/10 rounded-3xl bg-surface-dark">
                                <div className="text-3xl font-black text-brand-500 mb-1">+150</div>
                                <div className="text-[10px] uppercase font-bold tracking-widest text-white/40">Proyectos 2024</div>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-32">
                        {projects.map((project, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                className={`flex flex-col ${i % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-12 md:gap-24`}
                            >
                                <div className="w-full lg:w-1/2 aspect-[16/10] rounded-[50px] overflow-hidden border border-white/10 relative group">
                                    <motion.img
                                        style={{ scale: i % 2 === 0 ? scale : 1 }}
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-12">
                                        <div className="p-4 bg-brand-600 rounded-full text-white shadow-xl shadow-brand-500/30 group-hover:rotate-45 transition-transform duration-500">
                                            <ArrowUpRight className="w-8 h-8" />
                                        </div>
                                    </div>
                                </div>

                                <div className="w-full lg:w-1/2\">
                                    <div className="flex items-center gap-3 mb-6">
                                        <div className="p-2 bg-brand-500/20 rounded-lg"><Drill className="w-5 h-5 text-brand-500" /></div>
                                        <span className="text-sm font-bold tracking-widest uppercase text-brand-400">{project.type}</span>
                                    </div>
                                    <h2 className="text-4xl md:text-5xl font-black mb-6 uppercase leading-tight">{project.title}</h2>
                                    <p className="text-white/60 text-lg md:text-xl font-medium mb-10">
                                        {project.desc}
                                    </p>
                                    <div className="flex items-center gap-4 text-white p-4 rounded-2xl bg-surface-dark border border-white/5 w-fit">
                                        <MapPin className="w-5 h-5 text-brand-500" />
                                        <span className="font-bold tracking-tight">{project.location}</span>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </main>
        </div>
    );
}
