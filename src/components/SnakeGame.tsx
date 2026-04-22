import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, RefreshCw, Play, Pause } from 'lucide-react';
import { Point, Direction } from '../types';
import { GRID_SIZE, INITIAL_SPEED, MIN_SPEED, SPEED_INCREMENT } from '../constants';

const getRandomPoint = (): Point => ({
  x: Math.floor(Math.random() * GRID_SIZE),
  y: Math.floor(Math.random() * GRID_SIZE),
});

export const SnakeGame: React.FC = () => {
  const [snake, setSnake] = useState<Point[]>([{ x: 10, y: 10 }]);
  const [food, setFood] = useState<Point>(getRandomPoint());
  const [direction, setDirection] = useState<Direction>('RIGHT');
  const [isGameOver, setIsGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [speed, setSpeed] = useState(INITIAL_SPEED);

  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);

  const moveSnake = useCallback(() => {
    if (isGameOver || isPaused) return;

    setSnake((prevSnake) => {
      const head = prevSnake[0];
      const newHead = { ...head };

      switch (direction) {
        case 'UP': newHead.y -= 1; break;
        case 'DOWN': newHead.y += 1; break;
        case 'LEFT': newHead.x -= 1; break;
        case 'RIGHT': newHead.x += 1; break;
      }

      // Check wall collision
      if (
        newHead.x < 0 ||
        newHead.x >= GRID_SIZE ||
        newHead.y < 0 ||
        newHead.y >= GRID_SIZE ||
        prevSnake.some((segment) => segment.x === newHead.x && segment.y === newHead.y)
      ) {
        setIsGameOver(true);
        if (score > highScore) setHighScore(score);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check food collision
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore((s) => s + 10);
        setFood(getRandomPoint());
        setSpeed((s) => Math.max(MIN_SPEED, s - SPEED_INCREMENT));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, isGameOver, isPaused, score, highScore]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction !== 'DOWN') setDirection('UP'); break;
        case 'ArrowDown': if (direction !== 'UP') setDirection('DOWN'); break;
        case 'ArrowLeft': if (direction !== 'RIGHT') setDirection('LEFT'); break;
        case 'ArrowRight': if (direction !== 'LEFT') setDirection('RIGHT'); break;
        case ' ': setIsPaused((p) => !p); break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    if (!isPaused && !isGameOver) {
      gameLoopRef.current = setInterval(moveSnake, speed);
    } else {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    }
    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [isPaused, isGameOver, moveSnake, speed]);

  const resetGame = () => {
    setSnake([{ x: 10, y: 10 }]);
    setFood(getRandomPoint());
    setDirection('RIGHT');
    setIsGameOver(false);
    setIsPaused(false);
    setScore(0);
    setSpeed(INITIAL_SPEED);
  };

  return (
    <div className="flex flex-col items-center justify-center p-8 bg-zinc-950/50 backdrop-blur-xl rounded-3xl border border-zinc-800 shadow-2xl space-y-6">
      <div className="flex justify-between w-full px-4 items-end">
        <div>
          <p className="text-zinc-500 text-xs font-mono tracking-widest uppercase">Current Score</p>
          <h2 className="text-4xl font-bold text-cyan-400 font-sans tracking-tighter drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]">
            {score.toString().padStart(4, '0')}
          </h2>
        </div>
        <div className="text-right">
          <p className="text-zinc-500 text-xs font-mono tracking-widest uppercase flex items-center justify-end gap-1">
             High Score <Trophy size={10} className="text-yellow-500" />
          </p>
          <h3 className="text-xl font-medium text-zinc-100 font-sans tracking-tight">
            {highScore.toString().padStart(4, '0')}
          </h3>
        </div>
      </div>

      <div 
        className="relative border-4 border-zinc-900 rounded-xl overflow-hidden bg-zinc-900/30"
        style={{ 
          width: GRID_SIZE * 20, 
          height: GRID_SIZE * 20,
          backgroundSize: '20px 20px',
          backgroundImage: 'linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)'
        }}
      >
        <AnimatePresence>
          {isGameOver && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/80 backdrop-blur-sm"
            >
              <h3 className="text-5xl font-black text-rose-500 italic uppercase mb-2">Game Over</h3>
              <p className="text-zinc-400 mb-6 font-mono text-sm">FINAL SCORE: {score}</p>
              <button 
                onClick={resetGame}
                className="flex items-center gap-2 px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-black font-bold rounded-full transition-all active:scale-95 shadow-[0_0_15px_rgba(6,182,212,0.5)]"
              >
                <RefreshCw size={18} /> TRY AGAIN
              </button>
            </motion.div>
          )}

          {isPaused && !isGameOver && (
             <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-black/40 backdrop-blur-[2px]"
              >
                <button 
                  onClick={() => setIsPaused(false)}
                  className="w-16 h-16 flex items-center justify-center bg-white/10 hover:bg-white/20 border border-white/20 rounded-full transition-all active:scale-90 group"
                >
                  <Play size={32} className="text-white fill-white group-hover:scale-110 transition-transform ml-1" />
                </button>
                <p className="mt-4 text-white/50 text-xs font-mono uppercase tracking-widest">Space to start</p>
              </motion.div>
          )}
        </AnimatePresence>

        {/* Snake rendering */}
        {snake.map((segment, i) => (
          <motion.div
            key={`${i}-${segment.x}-${segment.y}`}
            layoutId={`${i}-${segment.x}-${segment.y}`}
            className="absolute rounded-sm"
            style={{
              left: segment.x * 20,
              top: segment.y * 20,
              width: 18,
              height: 18,
              margin: 1,
              backgroundColor: i === 0 ? '#22d3ee' : '#0891b2',
              boxShadow: i === 0 ? '0 0 10px rgba(34,211,238,0.8)' : 'none',
              zIndex: 5
            }}
          />
        ))}

        {/* Food rendering */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: [0.8, 1.2, 1] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="absolute rounded-full bg-rose-500 shadow-[0_0_12px_rgba(244,63,94,0.8)]"
          style={{
            left: food.x * 20 + 4,
            top: food.y * 20 + 4,
            width: 12,
            height: 12,
          }}
        />
      </div>

      <div className="flex gap-4 w-full">
         <button 
            onClick={() => setIsPaused(p => !p)}
            className="flex-1 py-3 px-4 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 font-mono text-xs uppercase tracking-widest transition-colors"
          >
            {isPaused ? 'Resume' : 'Pause'}
          </button>
          <button 
            onClick={resetGame}
            className="py-3 px-6 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-500 transition-colors"
          >
            <RefreshCw size={16} />
          </button>
      </div>
    </div>
  );
};
