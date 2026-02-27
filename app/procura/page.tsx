"use client";

import React from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import { Upload, Send, FileText, ShieldCheck, Mail, ChevronRight } from "lucide-react";

export default function ProcuraPage() {
    return (
        <div className="min-h-screen bg-[#0a0a0c] text-white">
            <Navbar />

            <main className="pt-32 pb-24 grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-7xl mx-auto px-6 md:px-12">
                {/* Sidebar Info */}
                <div className="lg:col-span-4 space-y-8">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                    >
                        <h1 className="text-5xl font-black mb-6 uppercase tracking-tight">Portal de <span className="text-brand-500">Procura</span></h1>
                        <p className="text-white/60 text-lg leading-relaxed mb-8">
                            Inicie su proceso de adquisición industrial cargando sus especificaciones técnicas. Nuestro equipo de ingeniería responderá en tiempo récord.
                        </p>
                    </motion.div>

                    <div className="space-y-4">
                        {[
                            { text: "Respuesta en <24 horas", icon: <Send className="w-5 h-5" /> },
                            { text: "Cotizaciones Técnicas detallas", icon: <FileText className="w-5 h-5" /> },
                            { text: "Protocolo de Seguridad RFQ", icon: <ShieldCheck className="w-5 h-5" /> },
                        ].map((item, i) => (
                            <div key={i} className="flex items-center gap-4 p-4 rounded-2xl bg-surface-dark border border-white/5">
                                <div className="p-2 bg-brand-500/10 text-brand-500 rounded-lg">
                                    {item.icon}
                                </div>
                                <span className="font-bold text-sm text-white/80 uppercase">{item.text}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Form area */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="lg:col-span-8 bg-surface-dark border border-white/10 p-8 md:p-12 rounded-[40px] shadow-2xl relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 p-8 opacity-5">
                        <Mail className="w-64 h-64 text-brand-500" />
                    </div>

                    <form className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-widest text-white/40 ml-2">Nombre de Contacto</label>
                            <input type="text" className="w-full bg-black/40 border border-white/10 rounded-2xl py-4 px-6 focus:border-brand-500/50 outline-none transition-all" placeholder="Ej. Juan Pérez" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-widest text-white/40 ml-2">Correo Corporativo</label>
                            <input type="email" className="w-full bg-black/40 border border-white/10 rounded-2xl py-4 px-6 focus:border-brand-500/50 outline-none transition-all" placeholder="juan@empresa.com" />
                        </div>
                        <div className="md:col-span-2 space-y-2">
                            <label className="text-xs font-bold uppercase tracking-widest text-white/40 ml-2">Tipo de Requerimiento</label>
                            <select className="w-full bg-black/40 border border-white/10 rounded-2xl py-4 px-6 focus:border-brand-500/50 outline-none transition-all appearance-none cursor-pointer">
                                <option>Suministro de Equipos (Bombas, Valvulería)</option>
                                <option>Instrumentación y Automatización</option>
                                <option>Dotación de EPP Industrial</option>
                                <option>Servicios Técnicos Especializados</option>
                            </select>
                        </div>
                        <div className="md:col-span-2 space-y-2">
                            <label className="text-xs font-bold uppercase tracking-widest text-white/40 ml-2">Descripción breve</label>
                            <textarea rows={4} className="w-full bg-black/40 border border-white/10 rounded-2xl py-4 px-6 focus:border-brand-500/50 outline-none transition-all" placeholder="Detalle los equipos o servicios requeridos..."></textarea>
                        </div>

                        <div className="md:col-span-2">
                            <label className="group flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-white/10 rounded-[30px] hover:border-brand-500/50 hover:bg-brand-500/5 transition-all cursor-pointer">
                                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                    <Upload className="w-8 h-8 text-white/20 group-hover:text-brand-500 group-hover:scale-110 transition-all mb-3" />
                                    <p className="text-sm font-bold text-white/40 group-hover:text-white/60">Cargar RFQ o Lista de Insumos (PDF/Excel)</p>
                                </div>
                                <input type="file" className="hidden" />
                            </label>
                        </div>

                        <div className="md:col-span-2 pt-4">
                            <button className="w-full bg-brand-600 hover:bg-brand-500 text-white font-black text-xl py-6 rounded-3xl transition-all shadow-[0_0_30px_rgba(255,145,10,0.3)] flex items-center justify-center gap-3 active:scale-[0.98]">
                                Enviar Solicitud RFQ <ChevronRight className="w-6 h-6" />
                            </button>
                        </div>
                    </form>
                </motion.div>
            </main>
        </div>
    );
}
