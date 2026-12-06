'use client';

import { motion } from 'framer-motion';
import { Cpu, Zap, Lock, ShieldCheck, Fingerprint } from 'lucide-react';

export function WhyChooseUs() {
  return (
    <section className="py-32 bg-[#050505] relative border-y border-white/5">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20 max-w-3xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold tracking-tighter mb-6"
          >
            Built for the <span className="text-gradient">future.</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-white/60"
          >
            At MagnumKare, we specialise in providing smart and effective digital solutions to businesses in Lucknow, Delhi, Noida, Bareilly and Shahjahanpur.
          </motion.p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          
          {/* Card 1: Large Left */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-2 md:row-span-2 glass-panel p-8 md:p-12 rounded-[2rem] relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-accent-cyan/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            
            <div className="relative z-10 h-full flex flex-col justify-between">
              <div>
                <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-8 text-accent-cyan">
                  <Cpu className="w-8 h-8" />
                </div>
                <h3 className="text-3xl font-bold text-white mb-4 tracking-tight">Full-Service Digital Solutions</h3>
                <p className="text-white/60 text-lg max-w-md">
                  From digital marketing and website development to mobile app creation, social media strategy, and Google Ads management – we cover it all.
                </p>
              </div>
              
              <div className="mt-12 h-40 border border-white/10 rounded-xl bg-black/50 overflow-hidden relative">
                {/* Visual abstract representation */}
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPgo8cmVjdCB3aWR0aD0iOCIgaGVpZ2h0PSI4IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDUiLz4KPC9zdmc+')] opacity-20" />
                <motion.div 
                  animate={{ x: [0, 100, 0] }} 
                  transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                  className="absolute top-1/2 left-1/4 w-32 h-32 bg-accent-cyan/20 blur-2xl rounded-full" 
                />
              </div>
            </div>
          </motion.div>

          {/* Card 2: Top Right */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="glass-panel p-8 rounded-[2rem] relative overflow-hidden group min-h-[300px]"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-accent-violet/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            <div className="relative z-10">
              <Zap className="w-8 h-8 text-accent-violet mb-6" />
              <h3 className="text-xl font-bold text-white mb-3">User-Centric Design</h3>
              <p className="text-white/60 text-sm">
                Our team focuses on crafting user-friendly experiences with cutting-edge UI/UX design to help businesses grow online.
              </p>
            </div>
          </motion.div>

          {/* Card 3: Bottom Right */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="glass-panel p-8 rounded-[2rem] relative overflow-hidden group min-h-[300px]"
          >
            <div className="absolute inset-0 bg-gradient-to-tl from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            <div className="relative z-10">
              <ShieldCheck className="w-8 h-8 text-primary mb-6" />
              <h3 className="text-xl font-bold text-white mb-3">Proven Results</h3>
              <p className="text-white/60 text-sm">
                Whether it&apos;s boosting your online presence or building a feature-rich app, we deliver the best services to suit your needs.
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
