'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Monitor, Server, ArrowRight, ArrowLeft, RefreshCw, Info, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';

type HandshakeState = 'IDLE' | 'SYN_SENT' | 'SYN_ACK_RECEIVED' | 'ESTABLISHED';

export default function HandshakeVisualizer() {
  const [state, setState] = useState<HandshakeState>('IDLE');
  const [clientSeq, setClientSeq] = useState(0);
  const [serverSeq, setServerSeq] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    reset();
  }, []);

  const reset = () => {
    setState('IDLE');
    setClientSeq(Math.floor(Math.random() * 10000));
    setServerSeq(Math.floor(Math.random() * 10000));
    setIsAnimating(false);
  };

  const nextStep = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    
    setTimeout(() => {
      setIsAnimating(false);
      if (state === 'IDLE') setState('SYN_SENT');
      else if (state === 'SYN_SENT') setState('SYN_ACK_RECEIVED');
      else if (state === 'SYN_ACK_RECEIVED') setState('ESTABLISHED');
    }, 1500);
  };

  return (
    <div className="w-full glass-panel rounded-3xl p-8 overflow-hidden relative border-white/5 bg-black/40">
      <div className="flex justify-between items-center mb-12">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <RefreshCw className={cn("w-5 h-5", state === 'ESTABLISHED' ? "text-primary" : "text-gray-500")} />
          TCP 3-Way Handshake Lab
        </h3>
        <button 
          onClick={reset}
          className="text-xs font-mono text-gray-500 hover:text-white flex items-center gap-2 transition-colors"
        >
          <RefreshCw className="w-3 h-3" /> RESET LAB
        </button>
      </div>

      <div className="relative h-64 flex items-center justify-between px-12 mb-12">
        {/* Connection Line */}
        <div className="absolute left-1/2 top-1/2 -translate-y-1/2 -translate-x-1/2 w-[70%] h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        {/* Client */}
        <div className="relative z-10 flex flex-col items-center gap-4">
          <div className={cn(
            "w-20 h-20 rounded-2xl flex items-center justify-center border transition-all duration-500",
            state === 'ESTABLISHED' ? "bg-primary/20 border-primary shadow-[0_0_20px_rgba(16,185,129,0.3)]" : "bg-white/5 border-white/10"
          )}>
            <Monitor className={cn("w-10 h-10", state === 'ESTABLISHED' ? "text-primary" : "text-gray-400")} />
          </div>
          <div className="text-center font-mono">
            <div className="text-xs font-bold text-white">CLIENT</div>
            <div className="text-[10px] text-gray-500">192.168.1.5</div>
          </div>
        </div>

        {/* Packet Animation */}
        <AnimatePresence>
          {isAnimating && (
            <motion.div
              initial={{ x: state === 'SYN_SENT' ? '150%' : '-150%', opacity: 0 }}
              animate={{ x: state === 'SYN_SENT' ? '-150%' : '150%', opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
              className="absolute left-1/2 top-1/2 -translate-y-1/2 -translate-x-1/2 z-20"
            >
              <div className="bg-primary px-4 py-2 rounded-lg shadow-2xl border border-white/20 flex flex-col items-center gap-1">
                 <div className="text-[10px] font-black text-black">
                    {state === 'IDLE' ? 'SYN' : state === 'SYN_SENT' ? 'SYN-ACK' : 'ACK'}
                 </div>
                 <div className="w-8 h-0.5 bg-black/20 rounded-full" />
                 <div className="text-[8px] font-mono text-black/70">
                    SEQ: {state === 'IDLE' ? clientSeq : state === 'SYN_SENT' ? serverSeq : clientSeq + 1}
                 </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Server */}
        <div className="relative z-10 flex flex-col items-center gap-4">
          <div className={cn(
            "w-20 h-20 rounded-2xl flex items-center justify-center border transition-all duration-500",
            state === 'ESTABLISHED' ? "bg-secondary/20 border-secondary shadow-[0_0_20px_rgba(59,130,246,0.3)]" : "bg-white/5 border-white/10"
          )}>
            <Server className={cn("w-10 h-10", state === 'ESTABLISHED' ? "text-secondary" : "text-gray-400")} />
          </div>
          <div className="text-center font-mono">
            <div className="text-xs font-bold text-white">SERVER</div>
            <div className="text-[10px] text-gray-500">10.0.0.1 (Web)</div>
          </div>
        </div>
      </div>

      {/* Lab UI */}
      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-black/60 border border-white/5">
             <div className="text-[10px] font-mono text-gray-500 mb-2 uppercase">Current Connection State</div>
             <div className="flex items-center gap-3">
                <div className={cn("w-2 h-2 rounded-full animate-pulse", state === 'ESTABLISHED' ? "bg-green-500" : "bg-yellow-500")} />
                <span className="text-sm font-bold text-white tracking-widest">{state}</span>
             </div>
          </div>

          <div className="p-4 rounded-xl bg-black/60 border border-white/5 font-mono text-[10px] space-y-2">
             <div className="text-gray-500 border-b border-white/5 pb-2 mb-2">SEQUENCE TRACKING</div>
             <div className="flex justify-between">
                <span className="text-gray-400">Client Expected Next:</span>
                <span className="text-primary">{state === 'ESTABLISHED' ? serverSeq + 1 : '---'}</span>
             </div>
             <div className="flex justify-between">
                <span className="text-gray-400">Server Expected Next:</span>
                <span className="text-secondary">{state === 'ESTABLISHED' ? clientSeq + 1 : '---'}</span>
             </div>
          </div>
        </div>

        <div className="flex flex-col justify-center gap-4">
          <p className="text-xs text-gray-400 leading-relaxed italic">
            {state === 'IDLE' && "The client wants to start a conversation. Click the button to send a SYN (Synchronize) packet containing a random Sequence Number."}
            {state === 'SYN_SENT' && "The server received the SYN. It responds with SYN-ACK, acknowledging the client and sending its own sequence number."}
            {state === 'SYN_ACK_RECEIVED' && "Almost there! The client sends the final ACK. The connection is now reliably established for data transfer."}
            {state === 'ESTABLISHED' && "SUCCESS! The 3-way handshake is complete. Both sides have agreed on sequence numbers and are ready for HTTP data."}
          </p>
          
          {state !== 'ESTABLISHED' && (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={nextStep}
              disabled={isAnimating}
              className={cn(
                "w-full py-4 rounded-xl font-black text-sm uppercase tracking-[0.2em] transition-all",
                isAnimating ? "bg-gray-800 text-gray-600" : "bg-primary text-black shadow-lg shadow-primary/20 hover:neon-border-green"
              )}
            >
              {isAnimating ? "SENDING PACKET..." : (
                state === 'IDLE' ? "SEND SYN" : 
                state === 'SYN_SENT' ? "RECEIVE SYN-ACK" : 
                "SEND FINAL ACK"
              )}
            </motion.button>
          )}

          {state === 'ESTABLISHED' && (
             <div className="bg-green-500/10 border border-green-500/30 p-4 rounded-xl flex items-center gap-4">
                <CheckCircle2 className="w-8 h-8 text-green-500" />
                <div>
                   <div className="text-white font-bold text-sm">HANDSHAKE COMPLETE</div>
                   <div className="text-[10px] text-gray-400 uppercase">You've established a TCP session!</div>
                </div>
             </div>
          )}
        </div>
      </div>

      <div className="absolute -bottom-4 -right-4 opacity-5 pointer-events-none">
         <Info className="w-32 h-32" />
      </div>
    </div>
  );
}
