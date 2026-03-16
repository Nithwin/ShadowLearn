'use client';

import LessonLayout from '@/components/layout/LessonLayout';
import OsiModelInteractive from '@/components/OsiModelInteractive';
import { motion } from 'framer-motion';
import { ShieldAlert, Zap, Box, ArrowDown, ArrowUp } from 'lucide-react';

export default function OsiLesson() {
  return (
    <LessonLayout 
      moduleTitle="Module 1: The Core Architecture"
      lessonTitle="The OSI Model: A Deep Dive"
      nextLesson="/courses/networking/modules/m1-foundation/lessons/l2-hardware"
    >
      <section className="mb-12">
        <p className="text-xl text-gray-300 leading-relaxed mb-8">
          To master networking, you must first master the <span className="text-white font-bold">Open Systems Interconnection (OSI)</span> model. 
          It's not just a theoretical framework; it's the standard that governs how different communication protocols interact.
        </p>
        
        <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6 mb-12">
           <h3 className="flex items-center gap-2 text-primary font-bold mb-4 uppercase text-xs tracking-widest">
              <ShieldAlert className="w-4 h-4" />
              Why this matters for Hacking
           </h3>
           <p className="text-sm text-gray-400 leading-relaxed">
              Every network attack lives at a specific layer. ARP spoofing happens at <span className="text-white">Layer 2</span>. 
              DDoS attacks can target <span className="text-white">Layer 3 (ICMP flooding)</span> or <span className="text-white">Layer 7 (HTTP flooding)</span>. 
              Without understanding these layers, you're just clicking buttons—you're not a hacker.
           </p>
        </div>
      </section>

      {/* Flagship Interactive Feature */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
          <Zap className="w-6 h-6 text-yellow-500" />
          Interactive Visualization
        </h2>
        <OsiModelInteractive />
      </section>

      <section className="space-y-12 mb-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-2xl font-bold text-white mb-4">The PDU (Protocol Data Unit)</h2>
            <p className="text-gray-400 mb-6 font-light leading-relaxed">
              At each layer, the data we're sending is referred to by a different name. This is known as the **Protocol Data Unit (PDU)**. 
              Understanding PDUs is critical for packet analysis in tools like Wireshark.
            </p>
            <ul className="space-y-4">
              {[
                { layer: 'Layer 4', name: 'Segment (TCP) or Datagram (UDP)', color: 'text-secondary' },
                { layer: 'Layer 3', name: 'Packet', color: 'text-primary' },
                { layer: 'Layer 2', name: 'Frame', color: 'text-yellow-500' },
                { layer: 'Layer 1', name: 'Bits', color: 'text-orange-500' },
              ].map((item, idx) => (
                <motion.li 
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex items-center gap-4 bg-white/5 p-3 rounded-lg border border-white/5"
                >
                  <span className="text-[10px] font-mono font-bold text-gray-600 w-16">{item.layer}</span>
                  <span className={`font-bold ${item.color}`}>{item.name}</span>
                </motion.li>
              ))}
            </ul>
          </div>
          <div className="bg-black/40 border border-white/10 rounded-3xl p-8 relative overflow-hidden group">
             <Box className="w-12 h-12 text-primary mb-6 animate-bounce" />
             <h3 className="text-white font-bold mb-2">Did You Know?</h3>
             <p className="text-xs text-gray-500 leading-loose">
                Routers (Layer 3 devices) "strip" the Layer 2 Frame header and trailer to look at the Layer 3 Packet (IP header). 
                Once the router decides where it's going, it "re-encapsulates" the packet into a brand new Frame for the next hop.
             </p>
             <div className="absolute -right-4 -bottom-4 w-32 h-32 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/20 transition-all" />
          </div>
        </div>
      </section>

      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white mb-8 text-center">Encapsulation vs. Decapsulation</h2>
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
           <motion.div 
             whileHover={{ scale: 1.05 }}
             className="flex-1 glass-panel p-8 rounded-2xl border-primary/20 bg-primary/5 text-center"
           >
              <ArrowDown className="w-10 h-10 text-primary mx-auto mb-4" />
              <h3 className="text-white font-black mb-2 uppercase tracking-tighter">Encapsulation</h3>
              <p className="text-xs text-gray-400 font-mono">Top to Bottom (Sending)</p>
              <div className="mt-6 text-[10px] text-gray-500 text-left space-y-2 bg-black/60 p-4 rounded-lg">
                <div className="text-primary">+ DATA</div>
                <div className="text-secondary">+ TCP HEADER (L4)</div>
                <div className="text-primary">+ IP HEADER (L3)</div>
                <div className="text-yellow-500">+ MAC HEADER (L2)</div>
              </div>
           </motion.div>

           <div className="hidden md:block w-px h-32 bg-gradient-to-b from-transparent via-white/10 to-transparent" />

           <motion.div 
             whileHover={{ scale: 1.05 }}
             className="flex-1 glass-panel p-8 rounded-2xl border-secondary/20 bg-secondary/5 text-center"
           >
              <ArrowUp className="w-10 h-10 text-secondary mx-auto mb-4" />
              <h3 className="text-white font-black mb-2 uppercase tracking-tighter">Decapsulation</h3>
              <p className="text-xs text-gray-400 font-mono">Bottom to Top (Receiving)</p>
              <div className="mt-6 text-[10px] text-gray-500 text-left space-y-2 bg-black/60 p-4 rounded-lg">
                <div className="text-yellow-500">- MAC HEADER (L2)</div>
                <div className="text-primary">- IP HEADER (L3)</div>
                <div className="text-secondary">- TCP HEADER (L4)</div>
                <div className="text-white">= RAW DATA</div>
              </div>
           </motion.div>
        </div>
      </section>

      <section className="bg-gradient-to-r from-red-500/10 to-transparent border-l-4 border-red-500 p-8 rounded-r-2xl mb-20">
         <h3 className="text-white font-bold mb-2 flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-red-500" />
            Security Caveat
         </h3>
         <p className="text-sm text-gray-400 leading-relaxed italic">
            "The OSI model is a guide, not a law. Modern protocols often 'blur' these lines. 
            For example, MPLS operates between Layer 2 and Layer 3 (often called Layer 2.5), 
            and TLS (Layer 6) is often considered part of the Application layer in the TCP/IP model."
         </p>
      </section>
    </LessonLayout>
  );
}
