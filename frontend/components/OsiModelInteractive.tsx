'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layers, Server, Shield, Globe, Cpu, Cable, Send } from 'lucide-react';

const osiLayers = [
  { id: 7, name: 'Application', icon: Globe, color: 'text-pink-500', bg: 'bg-pink-500/10', border: 'border-pink-500/30', desc: 'Network applications & user interaction (HTTP, FTP, DNS)' },
  { id: 6, name: 'Presentation', icon: Layers, color: 'text-purple-500', bg: 'bg-purple-500/10', border: 'border-purple-500/30', desc: 'Data formatting, encryption & compression (SSL, TLS, JPEG)' },
  { id: 5, name: 'Session', icon: Shield, color: 'text-indigo-500', bg: 'bg-indigo-500/10', border: 'border-indigo-500/30', desc: 'Establishing & managing connections (NetBIOS, PPTP)' },
  { id: 4, name: 'Transport', icon: Send, color: 'var(--neon-blue)', bg: 'bg-blue-500/10', border: 'border-blue-500/30', desc: 'Reliable data delivery & error checking (TCP, UDP)' },
  { id: 3, name: 'Network', icon: Server, color: 'var(--neon-green)', bg: 'bg-green-500/10', border: 'border-green-500/30', desc: 'Routing and path determination (IP, ICMP, IPSec)' },
  { id: 2, name: 'Data Link', icon: Cpu, color: 'text-yellow-500', bg: 'bg-yellow-500/10', border: 'border-yellow-500/30', desc: 'Physical addressing & MAC (Ethernet, MAC, Switches)' },
  { id: 1, name: 'Physical', icon: Cable, color: 'text-orange-500', bg: 'bg-orange-500/10', border: 'border-orange-500/30', desc: 'Raw bit stream over physical medium (Cables, Hubs, Bits)' },
];

export default function OsiModelInteractive() {
  const [activeLayer, setActiveLayer] = useState<number | null>(null);

  return (
    <div className="w-full max-w-4xl mx-auto p-8 glass-panel rounded-2xl relative overflow-hidden">
      {/* Background Decorative */}
      <div className="absolute top-0 right-0 -m-20 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 -m-20 w-64 h-64 bg-secondary/10 rounded-full blur-3xl" />

      <div className="text-center mb-10 relative z-10">
        <h2 className="text-3xl font-bold neon-text-green mb-2 glitch-effect" data-text="The OSI Model">The OSI Model</h2>
        <p className="text-gray-400">Hover or click on a layer to understand how data travels.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-8 relative z-10">
        {/* Layer Stack */}
        <div className="flex-1 flex flex-col gap-3">
          {osiLayers.map((layer, idx) => {
            const isActive = activeLayer === layer.id;
            const Icon = layer.icon;
            return (
              <motion.div
                key={layer.id}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                onHoverStart={() => setActiveLayer(layer.id)}
                onClick={() => setActiveLayer(layer.id)}
                className={`relative p-4 rounded-xl border cursor-pointer transition-all duration-300 flex items-center gap-4 group ${
                  isActive ? `glass-panel scale-[1.02] shadow-[0_0_15px_rgba(255,255,255,0.1)] ${layer.border} ${layer.bg}` : 'border-gray-800 bg-gray-900/50 hover:border-gray-600'
                }`}
              >
                {/* Number Badge */}
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-mono font-bold text-sm ${isActive ? 'bg-white/20 text-white' : 'bg-gray-800 text-gray-500'}`}>
                  {layer.id}
                </div>
                
                <Icon className={`w-6 h-6 ${isActive ? layer.color : 'text-gray-500'} transition-colors`} style={isActive ? { color: layer.color } : {}} />
                
                <div className="flex-1">
                  <h3 className={`font-bold tracking-wide ${isActive ? 'text-white' : 'text-gray-400'}`}>{layer.name}</h3>
                </div>

                {/* Animated Flow Indication */}
                {isActive && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute right-4 w-2 h-2 rounded-full bg-white animate-pulse"
                  />
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Info Panel side */}
        <div className="flex-1 h-full min-h-[400px]">
          <AnimatePresence mode="wait">
            {activeLayer ? (
              <motion.div
                key={activeLayer}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                className={`h-full p-8 rounded-2xl border ${osiLayers.find(l => l.id === activeLayer)?.border} glass-panel flex flex-col justify-center relative overflow-hidden`}
              >
                {/* Subtle large background icon */}
                {(() => {
                  const layer = osiLayers.find(l => l.id === activeLayer);
                  if (!layer) return null;
                  const ActiveIcon = layer.icon;
                  return <ActiveIcon className="absolute -right-10 -bottom-10 w-64 h-64 opacity-5 rotate-12" style={{ color: layer.color }} />;
                })()}

                <motion.div 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }} 
                  transition={{ delay: 0.2 }}
                >
                  <div className="text-sm font-mono text-gray-400 mb-2">Layer {activeLayer}</div>
                  <h3 className="text-4xl font-black text-white mb-6 tracking-tight">
                    {osiLayers.find(l => l.id === activeLayer)?.name}
                  </h3>
                  <div className="h-px w-full bg-gradient-to-r from-gray-700 to-transparent mb-6" />
                  
                  <p className="text-lg text-gray-300 leading-relaxed font-light">
                    {osiLayers.find(l => l.id === activeLayer)?.desc}
                  </p>

                  <div className="mt-8 grid grid-cols-2 gap-4">
                    <div className="bg-black/40 rounded-lg p-4 border border-white/5">
                      <div className="text-xs text-gray-500 font-mono mb-1">DATA UNIT</div>
                      <div className="font-medium text-white">
                        {activeLayer >= 5 ? 'Data' : activeLayer === 4 ? 'Segments' : activeLayer === 3 ? 'Packets' : activeLayer === 2 ? 'Frames' : 'Bits'}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ) : (
              <div className="h-full border border-dashed border-gray-800 rounded-2xl flex items-center justify-center p-8 text-center bg-black/20 text-gray-600 font-mono text-sm leading-loose">
                WAITING FOR SELECTION... <br/>
                <span className="animate-pulse">_</span>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
