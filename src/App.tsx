import { motion } from 'motion/react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { Shield, Sparkles } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#020205] text-zinc-100 flex flex-col items-center justify-center relative overflow-hidden font-sans selection:bg-cyan-500/30">
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-700/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-fuchsia-700/10 rounded-full blur-[120px] animate-pulse [animation-delay:2s]" />
        
        {/* Scanned Lines / Grid Texture */}
        <div 
          className="absolute inset-0 opacity-[0.03]" 
          style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#020205]/20 to-[#020205]" />
      </div>

      {/* Header Section */}
      <header className="relative z-10 pt-10 pb-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-4"
        >
          <Shield size={14} className="text-cyan-500" />
          <span className="text-[10px] font-mono tracking-widest uppercase text-zinc-400">Stable Build v1.0.4</span>
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-6xl md:text-8xl font-black italic tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-zinc-500 drop-shadow-[0_0_15px_rgba(255,255,255,0.1)] mb-2"
        >
          NEON RUSH
        </motion.h1>
        <p className="text-zinc-500 font-mono text-sm tracking-widest uppercase">Sonic Snake Arcade Integration</p>
      </header>

      {/* Main Content Grid */}
      <main className="relative z-10 w-full max-w-7xl px-4 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-20">
        
        {/* Music Player Side */}
        <motion.aside 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-4 space-y-6"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-zinc-800" />
            <span className="text-[10px] font-mono tracking-widest text-zinc-600 uppercase flex items-center gap-2">
              <Sparkles size={12} /> Live Deck
            </span>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-zinc-800" />
          </div>
          
          <MusicPlayer />
          
          <div className="p-6 bg-zinc-950/20 border border-zinc-900 rounded-2xl">
            <h4 className="text-xs font-mono text-zinc-500 uppercase tracking-widest mb-4">Arcade Instructions</h4>
            <ul className="space-y-3 text-xs text-zinc-400 font-mono">
              <li className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 shadow-[0_0_5px_rgba(6,182,212,1)]" />
                Arrows to Navigate
              </li>
              <li className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 shadow-[0_0_5px_rgba(6,182,212,1)]" />
                Space to Start/Pause
              </li>
              <li className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 shadow-[0_0_5px_rgba(6,182,212,1)]" />
                Control Beats below
              </li>
            </ul>
          </div>
        </motion.aside>

        {/* Center Game Window */}
        <motion.section 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-8 flex flex-col items-center"
        >
          <SnakeGame />
          
          {/* Footer Metadata */}
          <div className="mt-12 flex items-center gap-6 text-zinc-700 font-mono text-[10px] uppercase tracking-[0.3em]">
             <span>Sync Status: Ready</span>
             <span className="w-1 h-1 rounded-full bg-zinc-800" />
             <span>Audio Link: Established</span>
             <span className="w-1 h-1 rounded-full bg-zinc-800" />
             <span>Latency: 14ms</span>
          </div>
        </motion.section>

      </main>

      {/* Decorative Frame */}
      <div className="fixed inset-4 border border-white/[0.03] pointer-events-none rounded-[2rem] z-50 overflow-hidden" />
    </div>
  );
}

