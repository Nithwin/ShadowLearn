'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { LogIn, Mail, Lock, ArrowRight, Github, ShieldAlert } from 'lucide-react';
import Link from 'next/link';
import Logo from '@/components/ui/Logo';

export default function LoginPage() {
  const [formData, setFormData] = useState({ email: '', password: '' });

  return (
    <main className="min-h-screen bg-background flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-[120px] -z-10" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-10">
          <Link href="/" className="inline-flex justify-center mb-6">
            <Logo />
          </Link>
          <h1 className="text-3xl font-black text-white tracking-tighter mb-2 italic">WELCOME BACK</h1>
          <p className="text-gray-500 text-sm">Reconnect to the ShadowLearn node.</p>
        </div>

        <div className="glass-panel p-8 rounded-3xl border-white/5 shadow-2xl">
          <form className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-mono text-gray-500 uppercase tracking-widest pl-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
                <input 
                  type="email" 
                  placeholder="hacker@shadowlearn.io"
                  className="w-full bg-black/40 border border-white/5 rounded-xl py-3 pl-12 pr-4 text-white placeholder:text-gray-700 focus:border-primary/50 focus:outline-none transition-all"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between pl-1 pr-1">
                <label className="text-xs font-mono text-gray-500 uppercase tracking-widest">Password</label>
                <Link href="#" className="text-[10px] text-primary hover:neon-text-green transition-all uppercase font-bold">Forgot?</Link>
              </div>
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
              INITIALIZE SESSION
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </form>

          <div className="mt-8 pt-8 border-t border-white/5">
            <div className="text-center space-y-4">
              <div className="text-[10px] font-mono text-gray-600 uppercase tracking-widest">Terminal Auth</div>
              <button className="w-full py-3 bg-white/5 border border-white/10 rounded-xl text-white font-bold text-sm flex items-center justify-center gap-3 hover:bg-white/10 transition-all">
                <Github className="w-5 h-5" />
                SIGN IN WITH GITHUB
              </button>
            </div>
          </div>
        </div>

        <p className="mt-8 text-center text-sm text-gray-500">
          New to the network?{' '}
          <Link href="/signup" className="text-primary font-bold hover:neon-text-green transition-all">RECRUIT NOW</Link>
        </p>

        <div className="mt-12 flex justify-center gap-6 text-[10px] font-mono text-gray-700 uppercase tracking-widest">
           <div className="flex items-center gap-1">
              <ShieldAlert className="w-3 h-3" />
              <span>Encrypted Session</span>
           </div>
           <span>Shadow Protocol v4</span>
        </div>
      </motion.div>

      {/* CRT Overlay */}
      <div className="crt-overlay fixed inset-0 pointer-events-none opacity-10" />
    </main>
  );
}
