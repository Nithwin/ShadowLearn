'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Lock, ArrowRight, ShieldCheck, Github } from 'lucide-react';
import Link from 'next/link';
import Logo from '@/components/ui/Logo';

export default function SignupPage() {
  const [formData, setFormData] = useState({ username: '', email: '', password: '' });

  return (
    <main className="min-h-screen bg-background flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-[120px] -z-10" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-10">
          <Link href="/" className="inline-flex justify-center mb-6">
            <Logo />
          </Link>
          <h1 className="text-3xl font-black text-white tracking-tighter mb-2">JOIN THE NEXUS</h1>
          <p className="text-gray-500 text-sm">Start your visual learning journey today.</p>
        </div>

        <div className="glass-panel p-8 rounded-3xl border-white/5 shadow-2xl">
          <form className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-mono text-gray-500 uppercase tracking-widest pl-1">Display Name</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
                <input 
                  type="text" 
                  placeholder="cyber_pioneer"
                  className="w-full bg-black/40 border border-white/5 rounded-xl py-3 pl-12 pr-4 text-white placeholder:text-gray-700 focus:border-primary/50 focus:outline-none transition-all"
                  value={formData.username}
                  onChange={(e) => setFormData({...formData, username: e.target.value})}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-mono text-gray-500 uppercase tracking-widest pl-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
                <input 
                  type="email" 
                  placeholder="hacker@nexus.io"
                  className="w-full bg-black/40 border border-white/5 rounded-xl py-3 pl-12 pr-4 text-white placeholder:text-gray-700 focus:border-primary/50 focus:outline-none transition-all"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-mono text-gray-500 uppercase tracking-widest pl-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
                <input 
                  type="password" 
                  placeholder="••••••••"
                  className="w-full bg-black/40 border border-white/5 rounded-xl py-3 pl-12 pr-4 text-white placeholder:text-gray-700 focus:border-primary/50 focus:outline-none transition-all"
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                />
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-4 bg-primary text-black font-black uppercase tracking-widest rounded-xl shadow-lg shadow-primary/20 flex items-center justify-center gap-2 hover:neon-border-green transition-all"
            >
              INITIALIZE ACCOUNT
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </form>

          <div className="mt-8 pt-8 border-t border-white/5">
            <div className="text-center space-y-4">
              <div className="text-[10px] font-mono text-gray-600 uppercase tracking-widest">Or continue with</div>
              <button className="w-full py-3 bg-white/5 border border-white/10 rounded-xl text-white font-bold text-sm flex items-center justify-center gap-3 hover:bg-white/10 transition-all">
                <Github className="w-5 h-5" />
                GITHUB
              </button>
            </div>
          </div>
        </div>

        <p className="mt-8 text-center text-sm text-gray-500">
          Already a node in the network?{' '}
          <Link href="/login" className="text-primary font-bold hover:neon-text-green transition-all">LOGIN HERE</Link>
        </p>

        {/* Legal nodes */}
        <div className="mt-12 flex justify-center gap-6 text-[10px] font-mono text-gray-700 uppercase tracking-widest">
           <div className="flex items-center gap-1">
              <ShieldCheck className="w-3 h-3" />
              <span>Secure Transaction</span>
           </div>
           <span>Zero Trust Auth</span>
        </div>
      </motion.div>

      {/* CRT Overlay */}
      <div className="crt-overlay fixed inset-0 pointer-events-none opacity-10" />
    </main>
  );
}
