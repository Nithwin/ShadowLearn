'use client';

import { motion } from 'framer-motion';
import { Network, ArrowRight, Cpu, Binary } from 'lucide-react';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-background relative overflow-hidden">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6">
        {/* Animated Background Orbs */}
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] -z-10 animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-secondary/10 rounded-full blur-[120px] -z-10 animate-pulse" style={{ animationDelay: '1.5s' }} />

        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 glass-panel mb-8"
          >
            <div className="w-2 h-2 rounded-full bg-secondary animate-ping" />
            <span className="text-[10px] font-mono text-gray-400 uppercase tracking-[0.2em]">Universal CS Intelligence Hub</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-6xl md:text-8xl font-black text-white mb-8 tracking-tighter"
          >
            Experience <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-secondary to-accent">ShadowLearn.</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="max-w-3xl mx-auto text-gray-400 text-lg md:text-2xl leading-relaxed mb-12 font-light"
          >
            Experience Computer Science through high-fidelity interactive simulations. From <span className="text-white font-medium">Neural Networks</span> to <span className="text-white font-medium">Protocol Internals</span>. Fully free, forever.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap justify-center gap-6"
          >
            <Link 
              href="/signup"
              className="px-10 py-5 bg-primary text-black font-black uppercase tracking-widest rounded-2xl hover:scale-105 active:scale-95 transition-all shadow-2xl shadow-primary/20 flex items-center gap-3"
            >
              CREATE FREE ACCOUNT
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link 
              href="/courses"
              className="px-10 py-5 glass-panel border-white/10 text-white font-bold uppercase tracking-widest rounded-2xl hover:bg-white/5 transition-all backdrop-blur-3xl"
            >
              EXPLORE CURRICULUM
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Course Categories */}
      <section className="py-24 px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                icon: Network, 
                title: 'Systems & Networking', 
                desc: 'Dive into OSI layers, TCP/IP, and kernel-level data flow with real-time packet visualizations.',
                color: 'text-primary'
              },
              { 
                icon: Binary, 
                title: 'Math for AI/ML', 
                desc: 'Understand Linear Algebra, Calculus, and Gradient Descent through animated geometry.',
                color: 'text-secondary'
              },
              { 
                icon: Cpu, 
                title: 'OS & Hacking', 
                desc: 'Master memory management, process scheduling, and offensive security concepts.',
                color: 'text-accent'
              },
            ].map((cat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="group p-8 rounded-3xl border border-white/5 bg-black/40 hover:border-white/10 transition-all"
              >
                <cat.icon className={`w-10 h-10 ${cat.color} mb-6`} />
                <h3 className="text-xl font-bold text-white mb-4 tracking-tight">{cat.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed font-light mb-6">{cat.desc}</p>
                <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400 group-hover:text-white transition-colors cursor-pointer">
                  VIEW MODULES <ArrowRight className="w-3 h-3" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CRT Overlay Effect */}
      <div className="crt-overlay fixed inset-0 pointer-events-none opacity-20" />
    </main>
  );
}
