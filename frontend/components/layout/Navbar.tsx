import Link from 'next/link';
import { User, Menu, LogIn } from 'lucide-react';
import Logo from '@/components/ui/Logo';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/5 glass-panel px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <Logo />
          <span className="text-2xl font-black tracking-tighter text-white uppercase group-hover:neon-text-green transition-all">
            Shadow<span className="text-primary tracking-normal">Learn</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
          <Link href="/courses" className="hover:text-white transition-colors">All Courses</Link>
          <Link href="/labs" className="hover:text-white transition-colors">Virtual Labs</Link>
          <Link href="/community" className="hover:text-white transition-colors">Community</Link>
          <Link href="/docs" className="hover:text-white transition-colors">Documentation</Link>
        </div>

        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-white/5 rounded-lg transition-colors md:hidden">
            <Menu className="w-6 h-6 text-gray-400" />
          </button>
          
          <div className="hidden md:flex items-center gap-2">
            <Link 
              href="/login" 
              className="px-4 py-2 text-sm font-bold text-gray-400 hover:text-white transition-colors flex items-center gap-2"
            >
              <LogIn className="w-4 h-4" />
              LOGIN
            </Link>
            <Link 
              href="/signup" 
              className="px-4 py-2 bg-primary text-black text-sm font-black rounded-xl hover:scale-105 transition-all shadow-lg shadow-primary/20"
            >
              JOIN FREE
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-3 glass-panel px-3 py-1.5 rounded-full border-white/5 cursor-pointer hover:border-white/20 transition-all ml-2">
            <div className="w-6 h-6 rounded-full bg-secondary/20 flex items-center justify-center text-[10px] font-bold text-secondary">
              0
            </div>
            <span className="text-xs font-mono text-gray-300">0 XP</span>
            <div className="w-6 h-6 rounded-full bg-gray-800 overflow-hidden border border-white/10">
               <User className="w-full h-full p-1 text-gray-500" />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
