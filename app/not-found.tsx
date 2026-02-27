"use client";

import React from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Link from "next/link";
import { AlertTriangle, Home, RefreshCcw } from "lucide-react";

export default function NotFound() {
    return (
        <div className="min-h-screen bg-background-dark text-white flex flex-col items-center justify-center p-6 text-center">
            <Navbar />

            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="relative mb-8"
            >
                <div className="absolute inset-0 bg-brand-500/20 blur-[120px] rounded-full" />
                <AlertTriangle className="w-32 h-32 md:w-48 md:h-48 text-brand-500 relative z-10 animate-pulse" />
            </motion.div>

            <h1 className="text-6xl md:text-9xl font-black tracking-tighter mb-4 text-transparent bg-clip-text bg-gradient-to-b from-brand-300 to-brand-700">
                404
            </h1>

            <h2 className="text-2xl md:text-4xl font-bold mb-6 uppercase tracking-tight">Presión Perdida en el Sistema</h2>

            <p className="text-white/60 text-lg md:text-xl max-w-md mb-12 font-medium">
                La sección que estás buscando no se encuentra en el servidor o ha sido relocalizada por mantenimiento operacional.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/" className="h-16 px-10 bg-brand-600 hover:bg-brand-500 text-white rounded-full font-black text-lg transition-all flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(255,145,10,0.3)]">
                    <Home className="w-5 h-5" /> Regresar al Inicio
                </Link>
                <button
                    onClick={() => window.location.reload()}
                    className="h-16 px-10 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full font-black text-lg transition-all flex items-center justify-center gap-2"
                >
                    <RefreshCcw className="w-5 h-5" /> Reintentar Conexión
                </button>
            </div>

            {/* Decorative Blueprint Background */}
            <div className="absolute inset-x-0 bottom-0 h-[40vh] pointer-events-none opacity-10">
                <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>
            </div>
        </div>
    );
}
