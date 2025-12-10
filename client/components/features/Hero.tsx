'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-background">
      {/* Dynamic Background Mesh */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-[20%] -left-[10%] w-[70vw] h-[70vw] bg-primary/20 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute top-[10%] -right-[10%] w-[50vw] h-[50vw] bg-secondary/20 rounded-full blur-[100px]" />
        <div className="absolute -bottom-[20%] left-[20%] w-[60vw] h-[60vw] bg-accent/10 rounded-full blur-[100px]" />
        
        {/* Grid Overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_100%)]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="inline-block px-4 py-2 border border-accent/30 rounded-full bg-accent/5 backdrop-blur-sm mb-6"
          >
            <span className="text-accent font-mono text-sm tracking-widest uppercase">Next Gen E-commerce</span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-6xl md:text-8xl font-black tracking-tighter text-white mb-6 leading-[1.1]"
          >
            Discover <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent animate-gradient-x">The Unknown</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-gray-400 mb-10 max-w-xl leading-relaxed"
          >
            Experience the future of shopping with our curated collection of bleeding-edge tech and avant-garde fashion.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-wrap gap-4"
          >
            <Link href="/shop" className="group relative px-8 py-4 bg-primary rounded-full overflow-hidden shadow-[0_0_20px_rgba(74,0,224,0.5)] hover:shadow-[0_0_40px_rgba(74,0,224,0.7)] transition-all duration-300">
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              <span className="relative font-bold text-white flex items-center">
                Start Shopping <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
              </span>
            </Link>
            <Link href="#featured" className="px-8 py-4 border border-white/10 hover:border-accent/50 hover:bg-white/5 rounded-full font-bold text-white transition-all backdrop-blur-sm">
              Explore Collection
            </Link>
          </motion.div>
        </div>
        
        {/* Hero Visual/Placeholder */}
        <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="hidden lg:block relative"
        >
            <div className="relative w-full aspect-square bg-gradient-to-br from-surface to-black rounded-3xl border border-white/10 p-8 shadow-2xl flex items-center justify-center overflow-hidden group">
                {/* Decorative circles */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(74,0,224,0.1),transparent_70%)]" />
                <div className="text-center relative z-10">
                    <h3 className="text-9xl font-black text-white/5 group-hover:text-white/10 transition-colors duration-500 select-none">NX</h3>
                </div>
                {/* Floating Elements (Mock) */}
                <motion.div 
                    animate={{ y: [0, -20, 0] }}
                    transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                    className="absolute top-1/4 right-1/4 w-20 h-20 bg-accent/20 backdrop-blur-md rounded-2xl border border-accent/30"
                />
                <motion.div 
                    animate={{ y: [0, 30, 0] }}
                    transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
                    className="absolute bottom-1/4 left-1/4 w-24 h-24 bg-secondary/20 backdrop-blur-md rounded-full border border-secondary/30"
                />
            </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
