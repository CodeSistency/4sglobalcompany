"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import { Search, Filter, Download, Box, Gauge, Zap, Shield, ChevronRight } from "lucide-react";

const products = [
    { id: 1, name: "Bomba Centrifuga Industrial X100", category: "Bombas", spec: "Caudal: 500m3/h", reliability: "99.9%", icon: <Box className="w-6 h-6" /> },
    { id: 2, name: "Transmisor de Presión Digital", category: "Instrumentación", spec: "Rango: 0-5000 PSI", reliability: "Alta Precisión", icon: <Gauge className="w-6 h-6" /> },
    { id: 3, name: "Tablero de Control para Pozos", category: "Eléctrico", spec: "Voltaje: 480V/3PH", reliability: "NEMA 4X", icon: <Zap className="w-6 h-6" /> },
    { id: 4, name: "Traje de Protección Química", category: "Seguridad", spec: "Nivel A Certificado", reliability: "Resistente a Crudo", icon: <Shield className="w-6 h-6" /> },
    // ... more could be added
];

export default function ProductosPage() {
    const [searchTerm, setSearchTerm] = useState("");

    return (
        <div className="min-h-screen bg-background-dark text-white">
            <Navbar />

            <main className="pt-32 pb-24">
                <div className="max-w-7xl mx-auto px-6 md:px-12">
                    {/* Header */}
                    <div className="mb-16">
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-5xl md:text-6xl font-black tracking-tighter mb-6"
                        >
                            Catálogo <span className="text-brand-500">Técnico</span>
                        </motion.h1>
                        <p className="text-white/60 text-xl max-w-2xl">
                            Suministros de grado industrial certificados para operaciones de alto riesgo y máxima exigencia.
                        </p>
                    </div>

                    {/* Search/Filter Bar */}
                    <div className="flex flex-col md:flex-row gap-4 mb-12">
                        <div className="relative flex-grow">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 w-5 h-5" />
                            <input
                                type="text"
                                placeholder="Buscar por equipo, marca o especificación..."
                                className="w-full bg-surface-dark border border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:border-brand-500/50 outline-none transition-all"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <button className="bg-surface-dark border border-white/10 px-6 py-4 rounded-2xl flex items-center justify-center gap-2 hover:bg-surface-hover transition-colors">
                            <Filter className="w-5 h-5" />
                            Filtros
                        </button>
                    </div>

                    {/* Product Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {products.map((product) => (
                            <motion.div
                                key={product.id}
                                whileHover={{ y: -5 }}
                                className="bg-surface-dark border border-white/5 p-8 rounded-3xl hover:border-brand-500/30 transition-all group"
                            >
                                <div className="flex justify-between items-start mb-6">
                                    <div className="p-3 rounded-xl bg-brand-500/10 text-brand-500">
                                        {product.icon}
                                    </div>
                                    <span className="text-[10px] font-bold tracking-widest uppercase bg-white/5 px-2 py-1 rounded text-white/40">
                                        {product.category}
                                    </span>
                                </div>
                                <h3 className="text-xl font-bold mb-2 group-hover:text-brand-400 transition-colors uppercase">{product.name}</h3>
                                <div className="space-y-2 mb-8">
                                    <div className="flex justify-between text-sm py-2 border-b border-white/5">
                                        <span className="text-white/40">Especificación:</span>
                                        <span className="font-medium">{product.spec}</span>
                                    </div>
                                    <div className="flex justify-between text-sm py-2">
                                        <span className="text-white/40">Fiabilidad:</span>
                                        <span className="text-emerald-500 font-bold">{product.reliability}</span>
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    <button className="flex-grow bg-white/5 hover:bg-white/10 py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all">
                                        Ficha Técnica <Download className="w-4 h-4" />
                                    </button>
                                    <button className="p-3 bg-brand-600 rounded-xl hover:bg-brand-500 transition-colors">
                                        <ChevronRight className="w-5 h-5" />
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </main>
        </div>
    );
}
