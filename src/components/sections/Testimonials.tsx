'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Play, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Dr. Gaurav Mishra',
    role: 'Satyanand Hospital',
    quote: 'MagnumKare delivered exactly what we needed – a professional and user-friendly website for our hospital. The appointment booking system works seamlessly, making it easier for our patients to connect with us. Highly recommended!',
    videoCover: 'bg-gradient-to-br from-gray-800 to-gray-900',
  },
  {
    id: 2,
    name: 'Dr. Subrat Gupta',
    role: 'SB Diagnostics',
    quote: 'MagnumKare did a fantastic job creating a modern and efficient website for SB Diagnostics. Their attention to detail and the smooth functionality of the platform exceeded our expectations. Great work!',
    videoCover: 'bg-gradient-to-br from-gray-900 to-black',
  }
];

export function Testimonials() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);

  return (
    <section id="testimonials" className="py-32 bg-[#050505] overflow-hidden">
      <div className="container mx-auto px-6 mb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end justify-between"
        >
          <div>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4">
              Don&apos;t just take <br />
              <span className="text-gradient">our word for it.</span>
            </h2>
          </div>
          <p className="text-white/60 max-w-sm mt-6 md:mt-0">
            Hear from the industry leaders who have scaled their businesses with our infrastructure.
          </p>
        </motion.div>
      </div>

      <div ref={containerRef} className="w-full flex overflow-hidden">
        <motion.div style={{ x }} className="flex space-x-6 px-6 lg:px-20 w-max">
          {testimonials.map((t) => (
            <div key={t.id} className="w-[280px] xs:w-[320px] sm:w-[380px] md:w-[450px] h-[480px] sm:h-[550px] rounded-[2rem] overflow-hidden relative group cursor-pointer">
              {/* Video Cover Mockup */}
              <div className={`absolute inset-0 ${t.videoCover} transition-transform duration-700 group-hover:scale-105`} />
              
              {/* Noise overlay */}
              <div className="absolute inset-0 opacity-20 mix-blend-overlay bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noise%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noise)%22/%3E%3C/svg%3E')]" />

              {/* Play Button Overlay */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30">
                  <Play className="w-6 h-6 text-white ml-1" />
                </div>
              </div>

              {/* Gradient Overlay for Text */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10" />

              <div className="absolute inset-0 p-6 sm:p-8 flex flex-col justify-between z-20">
                <Quote className="w-8 h-8 sm:w-10 sm:h-10 text-white/20" />
                
                <div>
                  <p className="text-base sm:text-xl md:text-2xl font-medium text-white mb-4 sm:mb-6 leading-relaxed">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/10 border border-white/20" />
                    <div>
                      <h4 className="font-semibold text-white text-sm sm:text-base">{t.name}</h4>
                      <p className="text-xs sm:text-sm text-white/60">{t.role}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
