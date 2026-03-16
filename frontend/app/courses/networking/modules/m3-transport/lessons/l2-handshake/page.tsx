'use client';

import LessonLayout from '@/components/layout/LessonLayout';
import HandshakeVisualizer from '@/components/HandshakeVisualizer';
import { motion } from 'framer-motion';
import { Network, Zap, ShieldAlert, Cpu } from 'lucide-react';

export default function HandshakeLesson() {
  return (
    <LessonLayout 
      moduleTitle="Module 3: Transport Layer Mechanics"
      lessonTitle="The TCP 3-Way Handshake"
      prevLesson="/courses/networking/modules/m1-foundation/lessons/l1-osi"
    >
      <section className="mb-12">
        <p className="text-xl text-gray-300 leading-relaxed mb-8">
          In the world of networking, trust isn't a given—it's negotiated. Before a single byte of your webpage is sent, 
          a precise digital dance occurs between your browser and the server. This is the <span className="text-white font-bold">TCP 3-Way Handshake</span>.
        </p>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
           {[
             { title: 'Reliability', icon: Network, desc: 'Ensures data arrives intact and in the correct order.' },
             { title: 'Synchronization', icon: Zap, desc: 'Aligns sequence numbers between sender and receiver.' },
             { title: 'Negotiation', icon: Cpu, desc: 'Agrees on maximum segment size (MSS) and window scaling.' },
           ].map((item, i) => (
             <div key={i} className="bg-white/5 border border-white/5 p-6 rounded-2xl">
               <item.icon className="w-6 h-6 text-primary mb-4" />
               <h4 className="text-white font-bold text-sm mb-2">{item.title}</h4>
               <p className="text-[11px] text-gray-500 leading-relaxed">{item.desc}</p>
             </div>
           ))}
        </div>
      </section>

      {/* Flagship Interactive Feature */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-3">
          Interactive Lab: Establish the Connection
        </h2>
        <p className="text-gray-400 mb-8 text-sm">Follow the prompts to manually trigger the handshake segments.</p>
        <HandshakeVisualizer />
      </section>

      <section className="space-y-12 mb-20">
        <h2 className="text-2xl font-bold text-white mb-6">Deep Technical breakdown</h2>
        
        <div className="space-y-6">
           <div className="glass-panel p-6 rounded-xl border-white/5">
              <h3 className="text-primary font-bold mb-3 flex items-center gap-2">
                 <div className="w-2 h-2 rounded-full bg-primary" />
                 Step 1: SYN (Synchronize)
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                 The client sends a segment with the <span className="text-white">SYN</span> flag set. 
                 It generates a random **ISN (Initial Sequence Number)**. This ISN is vital—if it's predictable, 
                 an attacker could perform "TCP Sequence Number Prediction" to hijack your session.
              </p>
           </div>

           <div className="glass-panel p-6 rounded-xl border-white/5">
              <h3 className="text-secondary font-bold mb-3 flex items-center gap-2">
                 <div className="w-2 h-2 rounded-full bg-secondary" />
                 Step 2: SYN-ACK (Synchronize-Acknowledge)
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                 The server receives the SYN and responds with its own SYN flag set, PLUS the <span className="text-white">ACK</span> flag. 
                 It sets the Acknowledgment number to **Client ISN + 1**, telling the client: "I received your packet, I expect byte {'>'} Client ISN next."
              </p>
           </div>

           <div className="glass-panel p-6 rounded-xl border-white/5">
              <h3 className="text-white font-bold mb-3 flex items-center gap-2">
                 <div className="w-2 h-2 rounded-full bg-white" />
                 Step 3: ACK (Acknowledge)
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                 Finally, the client acknowledges the server's SYN-ACK. It sets the Acknowledgement number to **Server ISN + 1**. 
                 At this exact microsecond, the state machine on both sides moves to <span className="text-green-500 font-mono">ESTABLISHED</span>.
              </p>
           </div>
        </div>
      </section>

      <section className="bg-primary/5 border border-primary/20 p-8 rounded-3xl mb-20 relative overflow-hidden">
         <div className="relative z-10">
            <h3 className="text-white font-black text-xl mb-4 italic uppercase tracking-tighter">The "SYN Flood" Attack</h3>
            <p className="text-sm text-gray-400 leading-relaxed font-light mb-6">
               What happens if an attacker sends thousands of SYN packets but <span className="text-white">never sends the final ACK</span>? 
               The server keeps resources allocated in its "half-open" connection queue, eventually running out of memory and crashing. 
               This is a classic Denial of Service (DoS) technique.
            </p>
            <div className="flex items-center gap-2 text-primary font-mono text-[10px] font-bold">
               <ShieldAlert className="w-4 h-4" />
               DEFENSE TIP: ENABLE SYN COOKIES ON YOUR FIREWALL
            </div>
         </div>
         <Network className="absolute -right-8 -bottom-8 w-48 h-48 text-primary opacity-5 rotate-12" />
      </section>
    </LessonLayout>
  );
}
