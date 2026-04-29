/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Mail, Globe, ArrowRight, Trophy, Activity, Users, Target, Rocket, Instagram, Linkedin } from "lucide-react";

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-cyan-500/30 overflow-hidden relative">
      {/* Background Atmosphere */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-red-600/10 rounded-full blur-[120px]" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-12 flex flex-col min-h-screen">
        {/* Header/Logo Section */}
        <header className="flex justify-between items-center mb-24">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3 underline-offset-8"
          >
            {/* Refined SVG Logo based on the user's image - Stylized M / Wrestler stance */}
            <div className="relative w-12 h-12 flex items-center justify-center">
              <svg viewBox="0 0 100 100" className="w-full h-full">
                {/* Left Blue Stroke */}
                <path
                  d="M30 75 C20 60 25 35 45 25"
                  fill="none"
                  stroke="#00AEEF"
                  strokeWidth="12"
                  strokeLinecap="round"
                />
                {/* Right Red Stroke */}
                <path
                  d="M70 75 C80 60 75 35 55 25"
                  fill="none"
                  stroke="#ED1C24"
                  strokeWidth="12"
                  strokeLinecap="round"
                />
                {/* Center Navy Elements */}
                <path
                  d="M45 25 L50 40 L55 25"
                  fill="none"
                  stroke="#1E2A5E"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M35 75 L50 50 L65 75"
                  fill="none"
                  stroke="#1E2A5E"
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <div className="absolute inset-0 bg-blue-500/20 blur-xl rounded-full scale-50" />
            </div>
            <span className="text-2xl font-bold tracking-tighter">
              MatEdge<span className="text-gray-400">.Co</span>
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="hidden md:flex gap-6 text-sm font-mono text-gray-400 uppercase tracking-widest"
          >
            <span className="flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full"><Trophy size={14} className="text-yellow-500" /> ELITE</span>
            <span className="flex items-center gap-2"><Activity size={14} /> Performance</span>
            <span className="flex items-center gap-2"><Target size={14} /> Precision</span>
          </motion.div>
        </header>

        {/* Hero Section */}
        <main className="flex-grow flex flex-col justify-center max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono mb-8 self-start text-cyan-400">
              <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
              STATUS: CAMP IN SESSION
            </div>
            
            <h1 className="text-6xl md:text-8xl font-bold tracking-tight mb-8 leading-none">
              Master the edge <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-red-600">
                of the mat.
              </span>
            </h1>
            
            <p className="text-xl text-gray-400 mb-12 max-w-2xl leading-relaxed">
              Experience the future of wrestling methodology. MatEdge combines 
              elite championship coaching with data-driven performance analytics 
              to give you the ultimate technical advantage.
            </p>

            <div className="max-w-md">
              <p className="text-sm font-mono text-gray-500 uppercase tracking-[0.2em]">
                Digital infrastructure launch <span className="text-white">Q3 2026</span>
              </p>
            </div>
          </motion.div>
        </main>

        {/* Footer info blocks */}
        <footer className="mt-24 pt-12 border-t border-white/10 grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { icon: Rocket, title: "Explosive Dynamics", desc: "Proprietary training protocols designed to maximize your burst and recovery on the mat." },
            { icon: Activity, title: "Biometric Scouter", desc: "Real-time performance tracking that identifies technical gaps in your scrambles and finishes." },
            { icon: Users, title: "Global Network", desc: "Connecting elite wrestlers with championship lineage coaches from across the globe." }
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + i * 0.1 }}
              className="flex flex-col gap-4 group"
            >
              <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-cyan-500/10 transition-all group-hover:scale-110">
                <item.icon className="text-gray-400 group-hover:text-cyan-400 transition-colors" size={28} />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1 group-hover:text-cyan-400 transition-colors">{item.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed font-medium">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </footer>

        {/* Bottom Bar */}
        <div className="mt-24 py-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] font-mono text-gray-600 uppercase tracking-[0.2em]">
            <span className="order-2 md:order-1">&copy; 2026 MatEdge.Co // CHAMPIONSHIP METHODOLOGY</span>
            
            <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 order-1 md:order-2">
              <a 
                href="https://www.instagram.com/matedge.co" 
                target="_blank" 
                rel="no-referrer" 
                className="flex items-center gap-2 hover:text-cyan-400 transition-colors group"
              >
                <Instagram size={14} className="group-hover:scale-110 transition-transform" />
                <span>@matedge.co</span>
              </a>
              <a 
                href="https://www.instagram.com/matedge.co_calumprice" 
                target="_blank" 
                rel="no-referrer" 
                className="flex items-center gap-2 hover:text-red-500 transition-colors group"
              >
                <Instagram size={14} className="group-hover:scale-110 transition-transform" />
                <span>@calumprice</span>
              </a>
              <a 
                href="https://www.linkedin.com/company/matedge-co/" 
                target="_blank" 
                rel="no-referrer" 
                className="flex items-center gap-2 hover:text-blue-500 transition-colors group"
              >
                <Linkedin size={14} className="group-hover:scale-110 transition-transform" />
                <span>LinkedIn</span>
              </a>
              <div className="h-4 w-px bg-white/10 hidden lg:block" />
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Safety</a>
            </div>
        </div>
      </div>
    </div>
  );
}

