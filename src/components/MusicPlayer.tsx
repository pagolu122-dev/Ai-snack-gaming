import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Music } from 'lucide-react';
import { TRACKS } from '../constants';

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const track = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play().catch(() => {
        // Handle autoplay policy
        setIsPlaying(false);
      });
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateProgress = () => {
      const percentage = (audio.currentTime / audio.duration) * 100;
      setProgress(percentage || 0);
    };

    const handleEnded = () => {
      skipNext();
    };

    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('ended', handleEnded);
    return () => {
      audio.removeEventListener('timeupdate', updateProgress);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const skipNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const skipPrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  return (
    <div className="w-full max-w-md bg-zinc-950/40 backdrop-blur-2xl rounded-3xl p-6 border border-white/5 shadow-2xl">
      <audio ref={audioRef} src={track.audioUrl} />
      
      <div className="flex items-center gap-6 mb-8">
        <motion.div 
          animate={isPlaying ? { rotate: 360 } : {}}
          transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
          className="relative shrink-0 w-24 h-24 rounded-2xl overflow-hidden shadow-[0_0_20px_rgba(0,0,0,0.5)] border border-white/10"
        >
          <img 
            src={track.coverUrl} 
            alt={track.title} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        </motion.div>

        <div className="flex-1 overflow-hidden">
          <h3 className="text-xl font-bold text-white truncate drop-shadow-md">{track.title}</h3>
          <p className="text-zinc-500 font-mono text-xs uppercase tracking-widest">{track.artist}</p>
          <div className="mt-3 flex items-center gap-2 text-cyan-400/60">
            <Music size={12} />
            <span className="text-[10px] font-mono tracking-tighter">AI-GENERATED SYMPHONY</span>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        {/* Progress Bar */}
        <div className="relative h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden border border-white/5">
          <motion.div 
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-cyan-500 to-fuchsia-500"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
             <button onClick={skipPrev} className="p-2 text-zinc-400 hover:text-white hover:bg-white/5 rounded-full transition-all active:scale-90">
              <SkipBack size={24} fill="currentColor" opacity={0.2} />
            </button>
            <button 
              onClick={togglePlay}
              className="w-14 h-14 flex items-center justify-center bg-white text-black hover:bg-zinc-200 rounded-full transition-all active:scale-90 shadow-[0_0_20px_rgba(255,255,255,0.3)]"
            >
              {isPlaying ? <Pause size={28} fill="currentColor" /> : <Play size={28} fill="currentColor" className="ml-1" />}
            </button>
            <button onClick={skipNext} className="p-2 text-zinc-400 hover:text-white hover:bg-white/5 rounded-full transition-all active:scale-90">
              <SkipForward size={24} fill="currentColor" opacity={0.2} />
            </button>
          </div>

          <div className="flex items-center gap-2 text-zinc-500 bg-black/20 py-1.5 px-3 rounded-full border border-white/5">
            <Volume2 size={16} />
            <div className="w-16 h-1 bg-zinc-800 rounded-full overflow-hidden">
              <div className="w-2/3 h-full bg-zinc-400 rounded-full" />
            </div>
          </div>
        </div>
      </div>
      
      {/* Visualizer Mock */}
      <div className="flex items-end justify-between gap-1 h-8 mt-10 px-2 opacity-30">
        {[...Array(24)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ 
              height: isPlaying ? [
                Math.random() * 100 + "%", 
                Math.random() * 100 + "%", 
                Math.random() * 100 + "%"
              ] : "20%" 
            }}
            transition={{ repeat: Infinity, duration: 0.5 + Math.random(), ease: "easeInOut" }}
            className="flex-1 bg-gradient-to-t from-cyan-900 to-cyan-400 rounded-t-sm"
          />
        ))}
      </div>
    </div>
  );
};
