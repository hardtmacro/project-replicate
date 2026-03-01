'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Play, 
  Sparkles, 
  Zap, 
  Shield, 
  Maximize2, 
  ChevronRight, 
  Menu, 
  X, 
  Layers, 
  Video, 
  Brain, 
  Cpu, 
  Compass, 
  Target,
  Quote
} from 'lucide-react';
import { clsx } from 'clsx';

// --- Types ---
type Feature = {
  title: string;
  description: string;
  icon: React.ElementType;
};

type Principle = {
  quote: string;
  subtext: string;
};

// --- Data ---
const FEATURES: Feature[] = [
  {
    title: "Abstract to Visual",
    description: "Our neural engines interpret the core essence of your ideas, translating philosophy into cinematic frames.",
    icon: Brain,
  },
  {
    title: "Effortless Mastery",
    description: "Complex video editing is reduced to simple intent. The system rewards the subtle with professional results.",
    icon: Sparkles,
  },
  {
    title: "Dynamic Systems",
    description: "Built on responsive architectures that adapt to your creative constraints and spark brilliance.",
    icon: Cpu,
  },
];

const PHILOSOPHICAL_PRINCIPLES: Principle[] = [
  { quote: "Building isn't enough, find what truly attracts.", subtext: "Resonance over volume." },
  { quote: "Ultimate Escape from Complexity.", subtext: "Simplicity is the final form of sophistication." },
  { quote: "Dynamic trust is built, not forced.", subtext: "Authenticity in every frame." },
  { quote: "The Art of Achieving Without Force.", subtext: "Flow state as a service." },
  { quote: "Constraints spark creative brilliance.", subtext: "Limitations are our greatest canvas." },
  { quote: "Prediction reads, design draws it.", subtext: "Anticipating your next creative move." },
];

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={clsx(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
      scrolled ? "bg-neutral-950/80 backdrop-blur-md border-neutral-800 py-3" : "bg-transparent border-transparent py-6"
    )}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
            <Video className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-bold tracking-tighter text-white">MAXROOM</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {["Process", "Principles", "Showcase"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-neutral-400 hover:text-white transition-colors text-sm font-medium uppercase tracking-widest">
              {item}
            </a>
          ))}
          <button className="bg-white text-neutral-950 px-6 py-2.5 rounded-full text-sm font-bold hover:bg-neutral-200 transition-colors">
            Start Creating
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-neutral-900 border-b border-neutral-800 overflow-hidden"
          >
            <div className="flex flex-col gap-4 p-6">
              {["Process", "Principles", "Showcase"].map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setIsOpen(false)} className="text-neutral-400 text-lg">
                  {item}
                </a>
              ))}
              <button className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold">
                Get Started
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const VideoPreview = () => {
  const [prompt, setPrompt] = useState("A cinematic journey through a neon cyberpunk city at dawn...");
  const [isGenerating, setIsGenerating] = useState(false);

  const simulateGeneration = () => {
    setIsGenerating(true);
    setTimeout(() => setIsGenerating(false), 3000);
  };

  return (
    <div className="relative w-full max-w-4xl mx-auto mt-20 group">
      <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
      <div className="relative bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden shadow-2xl">
        <div className="p-4 border-b border-neutral-800 flex items-center justify-between bg-neutral-900/50">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50"></div>
            <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50"></div>
          </div>
          <div className="text-xs text-neutral-500 font-mono">maxroom_engine_v2.0</div>
        </div>
        
        <div className="aspect-video bg-neutral-950 relative flex items-center justify-center overflow-hidden">
          {isGenerating ? (
            <div className="flex flex-col items-center gap-4">
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full"
              />
              <p className="text-indigo-400 font-mono animate-pulse">Synthesizing frames...</p>
            </div>
          ) : (
            <div className="w-full h-full relative group/video">
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent opacity-60"></div>
              {/* Mock Video Visuals */}
              <div className="absolute inset-0 flex items-center justify-center">
                 <motion.div 
                  initial={{ scale: 0.9 }}
                  animate={{ scale: 1 }}
                  className="w-20 h-20 bg-white/10 backdrop-blur-xl rounded-full flex items-center justify-center border border-white/20 hover:scale-110 transition-transform cursor-pointer"
                  onClick={simulateGeneration}
                 >
                   <Play className="text-white fill-white w-8 h-8 ml-1" />
                 </motion.div>
              </div>
              <div className="absolute bottom-6 left-6 right-6">
                <div className="h-1 w-full bg-neutral-800 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: "30%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 10, repeat: Infinity }}
                    className="h-full bg-indigo-500"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="p-6 bg-neutral-900">
          <div className="flex flex-col md:flex-row gap-4">
            <input 
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="flex-1 bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-neutral-300 focus:outline-none focus:border-indigo-500 transition-colors"
              placeholder="Describe your vision..."
            />
            <button 
              onClick={simulateGeneration}
              disabled={isGenerating}
              className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white px-8 py-3 rounded-xl font-bold flex items-center justify-center gap-2 whitespace-nowrap transition-all"
            >
              <Sparkles className="w-4 h-4" />
              {isGenerating ? "Generating..." : "Create Video"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-200 selection:bg-indigo-500/30 font-sans">
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-indigo-600/10 blur-[120px] rounded-full -z-10"></div>
          
          <div className="container mx-auto px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-[0.2em] text-indigo-400 bg-indigo-400/10 border border-indigo-400/20 rounded-full uppercase">
                The Future of Storytelling
              </span>
              <h1 className="text-5xl md:text-8xl font-black text-white mb-8 tracking-tighter leading-[1.1]">
                Idea to Video <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
                  in Minutes.
                </span>
              </h1>
              <p className="max-w-2xl mx-auto text-lg md:text-xl text-neutral-400 mb-10 leading-relaxed">
                Maxroom bridges the gap between raw imagination and cinematic reality. 
                Experience the ultimate escape from complexity through AI-driven mastery.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button className="w-full sm:w-auto px-10 py-4 bg-white text-neutral-950 rounded-full font-bold text-lg hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] transition-all flex items-center justify-center gap-2">
                  Start Building <ChevronRight className="w-5 h-5" />
                </button>
                <button className="w-full sm:w-auto px-10 py-4 bg-neutral-900 text-white rounded-full font-bold text-lg border border-neutral-800 hover:bg-neutral-800 transition-all">
                  View Showcase
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 1 }}
            >
              <VideoPreview />
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section id="process" className="py-24 relative border-t border-neutral-900">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Simplify & Isolate</h2>
              <p className="text-neutral-500 uppercase tracking-widest text-sm font-bold">For Maximum Impact</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {FEATURES.map((feature, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ y: -10 }}
                  className="p-8 bg-neutral-900/50 border border-neutral-800 rounded-3xl hover:border-indigo-500/50 transition-all group"
                >
                  <div className="w-14 h-14 bg-indigo-600/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <feature.icon className="text-indigo-400 w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-4">{feature.title}</h3>
                  <p className="text-neutral-400 leading-relaxed">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Philosophical Foundation - Incorporating Original Content */}
        <section id="principles" className="py-24 bg-neutral-950 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-900/10 via-transparent to-transparent"></div>
          
          <div className="container mx-auto px-6 relative">
            <div className="max-w-3xl mb-16">
              <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">Built on Foundation</h2>
              <p className="text-xl text-neutral-400">Our technology is guided by a philosophy of excellence, where every choice shapes tomorrow.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {PHILOSOPHICAL_PRINCIPLES.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="p-10 bg-neutral-900/30 backdrop-blur-sm border border-neutral-800 rounded-2xl flex flex-col justify-between hover:bg-neutral-900/50 transition-colors"
                >
                  <div>
                    <Quote className="text-indigo-500/30 w-10 h-10 mb-6" />
                    <h4 className="text-2xl font-medium text-neutral-100 leading-snug mb-8">
                      {item.quote}
                    </h4>
                  </div>
                  <div className="pt-6 border-t border-neutral-800">
                    <span className="text-xs uppercase tracking-[0.3em] text-neutral-500 font-bold">
                      {item.subtext}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-20 p-12 bg-indigo-600 rounded-[3rem] text-center">
              <h3 className="text-3xl md:text-5xl font-black text-white mb-8 leading-tight">
                Release only when excellence is achieved.
              </h3>
              <button className="bg-white text-indigo-600 px-12 py-5 rounded-full font-black text-xl hover:scale-105 transition-transform">
                Experience Mastery Now
              </button>
            </div>
          </div>
        </section>

        {/* CTA / Final Section */}
        <section className="py-32 border-t border-neutral-900">
          <div className="container mx-auto px-6 text-center">
            <div className="flex justify-center gap-4 mb-12">
               {[Compass, Target, Maximize2, Shield].map((Icon, idx) => (
                 <div key={idx} className="w-16 h-16 bg-neutral-900 rounded-full flex items-center justify-center border border-neutral-800 text-neutral-500">
                   <Icon className="w-6 h-6" />
                 </div>
               ))}
            </div>
            <h2 className="text-4xl md:text-7xl font-bold text-white mb-8 tracking-tighter">
              Ready to draw <br /> your next vision?
            </h2>
            <p className="text-xl text-neutral-400 mb-12 max-w-xl mx-auto">
              Shaping tomorrow, one choice at a time. Join the inner circle of creators defining the next reality.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
               <div className="flex -space-x-3">
                 {[1,2,3,4].map(i => (
                   <div key={i} className="w-12 h-12 rounded-full border-2 border-neutral-950 bg-neutral-800 flex items-center justify-center overflow-hidden">
                     <div className={`w-full h-full bg-gradient-to-br from-indigo-${i}00 to-purple-${i}00`} />
                   </div>
                 ))}
                 <div className="w-12 h-12 rounded-full border-2 border-neutral-950 bg-neutral-900 flex items-center justify-center text-xs font-bold text-neutral-400">
                   +2k
                 </div>
               </div>
               <span className="text-neutral-500 font-medium italic">Already trusted by visionary teams.</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-neutral-950 py-20 border-t border-neutral-900">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <Video className="text-indigo-500 w-8 h-8" />
                <span className="text-2xl font-bold text-white tracking-tighter">MAXROOM</span>
              </div>
              <p className="text-neutral-500 leading-relaxed">
                Empowering mastery through dynamic AI systems. Achieving without force, one prompt at a time.
              </p>
            </div>
            
            <div>
              <h5 className="text-white font-bold mb-6">Platform</h5>
              <ul className="space-y-4 text-neutral-500">
                <li className="hover:text-indigo-400 cursor-pointer">AI Engine</li>
                <li className="hover:text-indigo-400 cursor-pointer">Style Guide</li>
                <li className="hover:text-indigo-400 cursor-pointer">Pricing</li>
                <li className="hover:text-indigo-400 cursor-pointer">API</li>
              </ul>
            </div>

            <div>
              <h5 className="text-white font-bold mb-6">Company</h5>
              <ul className="space-y-4 text-neutral-500">
                <li className="hover:text-indigo-400 cursor-pointer">Philosophy</li>
                <li className="hover:text-indigo-400 cursor-pointer">Ethics</li>
                <li className="hover:text-indigo-400 cursor-pointer">Careers</li>
                <li className="hover:text-indigo-400 cursor-pointer">Contact</li>
              </ul>
            </div>

            <div>
              <h5 className="text-white font-bold mb-6">Newsletter</h5>
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="Your email" 
                  className="bg-neutral-900 border border-neutral-800 rounded-lg px-4 py-2 w-full focus:outline-none focus:border-indigo-500" 
                />
                <button className="bg-indigo-600 p-2 rounded-lg text-white">
                  <ChevronRight />
                </button>
              </div>
              <p className="mt-4 text-xs text-neutral-600">Dynamic trust is built, not forced. We respect your inbox.</p>
            </div>
          </div>

          <div className="pt-8 border-t border-neutral-900 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-neutral-600 text-sm">
              &copy; {new Date().getFullYear()} Maxroom. All rights reserved. Journey through reality's unfolding.
            </p>
            <div className="flex gap-6">
              <span className="text-neutral-600 hover:text-white cursor-pointer text-sm">Privacy</span>
              <span className="text-neutral-600 hover:text-white cursor-pointer text-sm">Terms</span>
              <span className="text-neutral-600 hover:text-white cursor-pointer text-sm">Legal</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}