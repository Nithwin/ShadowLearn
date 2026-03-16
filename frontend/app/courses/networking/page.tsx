'use client';

import { motion } from 'framer-motion';
import { Network, Shield, Cpu, Globe, Server, Activity, ArrowRight, Lock, CheckCircle } from 'lucide-react';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';

const modules = [
  {
    id: 'm1',
    title: 'The Core Architecture',
    slug: 'm1-foundation',
    icon: Network,
    difficulty: 'Basic',
    lessons: 4,
    progress: 25,
    description: 'Master the OSI model, hardware layer, and the physical fundamentals of data transmission.',
    unlocked: true,
  },
  {
    id: 'm2',
    title: 'Internet Protocols (TCP/IP)',
    slug: 'm2-protocols',
    icon: Globe,
    difficulty: 'Intermediate',
    lessons: 6,
    progress: 0,
    description: 'Deep dive into IPv4/v6, logic of subnetting, and how routing protocols like BGP keep the web alive.',
    unlocked: true,
  },
  {
    id: 'm3',
    title: 'Transport Layer Mechanics',
    slug: 'm3-transport',
    icon: Activity,
    difficulty: 'Advanced',
    lessons: 5,
    progress: 0,
    description: 'Learn the difference between reliability and speed. TCP 3-way handshake and packet sequencing.',
    unlocked: false,
  },
  {
    id: 'm4',
    title: 'DNS & Network Services',
    slug: 'm4-services',
    icon: Server,
    difficulty: 'Advanced',
    lessons: 4,
    progress: 0,
    description: 'DHCP, DNS, and HTTP/S. How services are discovered and consumed across global networks.',
    unlocked: false,
  },
  {
    id: 'm5',
    title: 'Offensive Networking',
    slug: 'm5-security',
    icon: Shield,
    difficulty: 'Expert',
    lessons: 8,
    progress: 0,
    description: 'Packet sniffing, MITM attacks, and ARP Spoofing. Build a defensive mindset through offensive learning.',
    unlocked: false,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function NetworkingCoursePage() {
  return (
    <main className="min-h-screen bg-background relative overflow-hidden">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-20 pb-12 px-6 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-gradient-to-b from-primary/10 to-transparent blur-[120px] -z-10" />
        
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-mono mb-6"
          >
            <Activity className="w-3 h-3 animate-pulse" />
            <span>COURSE: ETHICAL NETWORKING 101</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight tracking-tighter"
          >
            Master the <span className="neon-text-blue">Hidden</span> Architecture
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="max-w-2xl mx-auto text-gray-400 text-lg md:text-xl leading-relaxed mb-10"
          >
            Go beyond simple IP addresses. Understand the raw flow of bits and the complex algorithms that power the global internet.
          </motion.p>

          <div className="flex flex-wrap justify-center gap-8 text-sm font-mono text-gray-500">
             <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-primary" />
                <span>5 MODULES</span>
             </div>
             <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-primary" />
                <span>27 LESSONS</span>
             </div>
             <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-primary" />
                <span>12 LABS</span>
             </div>
          </div>
        </div>
      </section>

      {/* Modules List */}
      <section className="pb-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-2xl font-bold text-white uppercase tracking-widest flex items-center gap-3">
              <div className="w-8 h-1 bg-primary rounded-full" />
              Course Map
            </h2>
            <div className="text-gray-500 text-sm font-mono">
              ESTIMATED TIME: ~14 HOURS
            </div>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {modules.map((module) => (
              <motion.div
                key={module.id}
                variants={itemVariants}
                whileHover={module.unlocked ? { y: -5, scale: 1.02 } : {}}
                className={`group relative p-6 rounded-2xl border transition-all duration-300 ${
                  module.unlocked 
                    ? 'glass-panel border-white/10 hover:border-primary/50' 
                    : 'bg-black/40 border-white/5 opacity-70 grayscale cursor-not-allowed'
                }`}
              >
                {!module.unlocked && (
                  <div className="absolute top-4 right-4 text-gray-600">
                    <Lock className="w-5 h-5" />
                  </div>
                )}

                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${module.unlocked ? 'bg-primary/10 text-primary' : 'bg-gray-800 text-gray-600'}`}>
                  <module.icon className="w-6 h-6" />
                </div>

                <div className="flex items-center gap-3 mb-2">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                    module.difficulty === 'Basic' ? 'border-green-500/20 text-green-500 bg-green-500/5' :
                    module.difficulty === 'Intermediate' ? 'border-blue-500/20 text-blue-500 bg-blue-500/5' :
                    'border-red-500/20 text-red-500 bg-red-500/5'
                  }`}>
                    {module.difficulty.toUpperCase()}
                  </span>
                  <span className="text-gray-500 text-[10px] font-mono">{module.lessons} LESSONS</span>
                </div>

                <h3 className={`text-xl font-bold mb-3 ${module.unlocked ? 'text-white' : 'text-gray-500'}`}>
                  {module.title}
                </h3>

                <p className="text-gray-400 text-sm leading-relaxed mb-6 font-light">
                  {module.description}
                </p>

                {module.progress > 0 && (
                   <div className="mb-6">
                      <div className="flex justify-between text-[10px] font-mono mb-1 text-gray-500">
                         <span>PROGRESS</span>
                         <span>{module.progress}%</span>
                      </div>
                      <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                         <div className="h-full bg-primary" style={{ width: `${module.progress}%` }} />
                      </div>
                   </div>
                )}

                {module.unlocked ? (
                  <Link 
                    href={`/courses/networking/modules/${module.slug}`}
                    className="flex items-center gap-2 text-primary font-bold text-sm group-hover:neon-text-green transition-all"
                  >
                    START LEARNING
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                ) : (
                  <span className="text-gray-600 font-bold text-sm">LOCKED</span>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CRT Overlay Effect */}
      <div className="crt-overlay fixed inset-0 pointer-events-none opacity-20" />
    </main>
  );
}
