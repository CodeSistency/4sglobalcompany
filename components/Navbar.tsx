"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";

interface NavbarProps {
    scrolled?: boolean;
}

export default function Navbar({ scrolled = true }: NavbarProps) {
    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-background-dark/80 backdrop-blur-md border-b border-white/10 py-4" : "bg-transparent py-6"
                }`}
        >
            <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="w-10 h-10 rounded-full bg-brand-500 flex items-center justify-center relative overflow-hidden group-hover:scale-105 transition-transform">
                        <span className="text-xl font-bold italic tracking-tighter text-white z-10">4S</span>
                        <motion.div
                            className="absolute inset-0 bg-gradient-to-tr from-black/40 to-transparent"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 4, ease: "linear", repeat: Infinity }}
                        />
                    </div>
                    <span className="text-xl font-bold tracking-tight">GLOBAL<span className="text-white/60 font-medium text-sm ml-1">COMPANY</span></span>
                </Link>

                <div className="hidden md:flex items-center gap-8 text-sm font-medium">
                    <Link href="/" className="text-white/80 hover:text-brand-400 transition-colors">Inicio</Link>
                    <Link href="/productos" className="text-white/80 hover:text-brand-400 transition-colors">Productos</Link>
                    <Link href="/proyectos" className="text-white/80 hover:text-brand-400 transition-colors">Proyectos</Link>
                    <Link href="/calidad" className="text-white/80 hover:text-brand-400 transition-colors">Calidad/HSE</Link>
                    <Link href="/procura" className="bg-brand-600 hover:bg-brand-500 text-white px-5 py-2 rounded-full transition-all shadow-lg shadow-brand-500/20">Solicitar Procura</Link>
                </div>

                <button className="md:hidden text-white">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="4" x2="20" y1="12" y2="12" />
                        <line x1="4" x2="20" y1="6" y2="6" />
                        <line x1="4" x2="20" y1="18" y2="18" />
                    </svg>
                </button>
            </div>
        </nav>
    );
}
