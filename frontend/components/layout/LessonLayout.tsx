'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, BookOpen, Shield } from 'lucide-react';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';

interface LessonLayoutProps {
  children: React.ReactNode;
  moduleTitle: string;
  lessonTitle: string;
  prevLesson?: string;
  nextLesson?: string;
}

export default function LessonLayout({ 
  children, 
  moduleTitle, 
  lessonTitle, 
  prevLesson, 
  nextLesson 
}: LessonLayoutProps) {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans">
      <Navbar />

      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar Navigation */}
        <aside className="w-80 border-r border-white/5 bg-black/40 hidden lg:flex flex-col">
          <div className="p-6 border-b border-white/5">
            <div className="text-[10px] font-mono text-primary mb-1 uppercase tracking-widest">Currently Learning</div>
            <h2 className="text-white font-bold leading-tight">{moduleTitle}</h2>
          </div>
          
          <nav className="flex-1 overflow-y-auto p-4 space-y-2">
            <div className="text-xs font-mono text-gray-600 px-2 py-4 uppercase">Course Modules</div>
            
            {[
              { id: 1, title: 'The OSI Model Deep-dive', active: lessonTitle.includes('OSI') },
              { id: 2, title: 'Hardware: Bits to Frames', active: false },
              { id: 3, title: 'Addressing: IPv4 vs IPv6', active: false },
              { id: 4, title: 'The Art of Subnetting', active: false },
              { id: 5, title: 'Routing Protocols (BGP/OSPF)', active: false },
            ].map((item) => (
              <div 
                key={item.id}
                className={`p-3 rounded-lg flex items-center gap-3 transition-all cursor-pointer ${
                  item.active ? 'bg-primary/10 border border-primary/30 text-white' : 'hover:bg-white/5 text-gray-500'
                }`}
              >
                <div className={`w-6 h-6 rounded flex items-center justify-center text-[10px] font-bold ${item.active ? 'bg-primary text-black' : 'bg-gray-800'}`}>
                  {item.id}
                </div>
                <span className="text-sm">{item.title}</span>
              </div>
            ))}
          </nav>

          <div className="p-6 border-t border-white/5 mt-auto">
            <div className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 rounded-xl p-4">
              <div className="flex items-center gap-3 mb-3">
                <Shield className="w-5 h-5 text-indigo-400" />
                <span className="text-xs font-bold text-white uppercase">Challenge Mode</span>
              </div>
              <p className="text-[10px] text-gray-400 mb-4">Complete this module to unlock the &quot;Break the Network&quot; hands-on lab.</p>
              <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                <div className="w-[20%] h-full bg-indigo-500" />
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 relative overflow-y-auto">
          {/* Header Progress Bar */}
          <div className="sticky top-0 z-20 w-full h-1 bg-white/5">
             <motion.div 
               initial={{ width: 0 }}
               animate={{ width: '45%' }}
               className="h-full bg-primary neon-border-green shadow-[0_0_10px_var(--primary)]"
             />
          </div>

          <div className="max-w-4xl mx-auto px-6 py-12 md:px-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <header className="mb-12">
                <Link 
                  href="/courses/networking"
                  className="inline-flex items-center gap-2 text-gray-500 hover:text-primary transition-colors text-sm font-mono mb-8 group"
                >
                  <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                  BACK TO MODULES
                </Link>
                <div className="flex items-center gap-3 mb-4">
                   <div className="bg-primary/10 text-primary px-3 py-1 rounded-full text-[10px] font-bold border border-primary/20 tracking-widest">LESSON 01</div>
                   <div className="h-px w-12 bg-white/10" />
                   <div className="flex items-center gap-1 text-gray-500 text-[10px] font-mono">
                      <BookOpen className="w-3 h-3" />
                      <span>15 MIN READ</span>
                   </div>
                </div>
                <h1 className="text-4xl md:text-5xl font-black text-white tracking-tighter mb-4 glitch-effect" data-text={lessonTitle}>
                  {lessonTitle}
                </h1>
              </header>

              <article className="prose prose-invert max-w-none prose-headings:text-white prose-p:text-gray-400 prose-p:leading-relaxed prose-strong:text-primary">
                {children}
              </article>

              {/* Navigation Footer */}
              <footer className="mt-20 pt-8 border-t border-white/5 flex items-center justify-between">
                {prevLesson ? (
                  <Link href={prevLesson} className="flex flex-col items-start gap-1 group">
                    <span className="text-[10px] text-gray-600 font-bold uppercase tracking-widest">Previous</span>
                    <div className="flex items-center gap-2 text-white group-hover:text-primary transition-colors">
                      <ChevronLeft className="w-5 h-5" />
                      <span className="font-bold">Hardware Layers</span>
                    </div>
                  </Link>
                ) : <div />}

                {nextLesson ? (
                  <Link href={nextLesson} className="flex flex-col items-end gap-1 group">
                    <span className="text-[10px] text-gray-600 font-bold uppercase tracking-widest">Next Up</span>
                    <div className="flex items-center gap-2 text-white group-hover:text-primary transition-colors text-right">
                      <span className="font-bold">IP Addressing Deep Dive</span>
                      <ChevronRight className="w-5 h-5" />
                    </div>
                  </Link>
                ) : <div />}
              </footer>
            </motion.div>
          </div>
        </main>
      </div>
      
      {/* Footer Meta */}
      <div className="h-8 border-t border-white/5 px-6 flex items-center justify-between text-[10px] font-mono text-gray-600 bg-black/60 relative z-30">
        <div className="flex items-center gap-4">
           <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span>TERMINAL STATUS: CONNECTED</span>
           </div>
           <span>ENC: RSA-4096</span>
        </div>
        <div>PATH: /courses/networking/m1/l1</div>
      </div>
    </div>
  );
}
