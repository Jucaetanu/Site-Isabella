/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Music, Play, Pause, Volume2, VolumeX } from 'lucide-react';

interface Note {
  id: number;
  char: string;
  x: number;
  delay: number;
  duration: number;
}

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [notes, setNotes] = useState<Note[]>([]);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // High quality royalty-free piano background melody
  const audioUrl = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3';

  useEffect(() => {
    // Create audio instance
    const audio = new Audio(audioUrl);
    audio.loop = true;
    audio.volume = 0.25; // Quiet background level
    audioRef.current = audio;

    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().catch((err) => {
        console.log('Audio autoplay prevented, user interaction required first', err);
      });
      setIsPlaying(true);
      generateNotes();
    }
  };

  const toggleMute = () => {
    if (!audioRef.current) return;
    audioRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const generateNotes = () => {
    const symbols = ['♫', '♪', '♩', '♬', '✨'];
    const generated = Array.from({ length: 8 }).map((_, i) => ({
      id: Date.now() + i,
      char: symbols[i % symbols.length],
      x: Math.random() * 60 + 20,
      delay: i * 0.4,
      duration: Math.random() * 3 + 3,
    }));
    setNotes(generated);
  };

  // Regeneration loop for notes when playing
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        generateNotes();
      }, 5000);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <div className="fixed top-4 right-4 z-40 pointer-events-auto">
      <div className="flex items-center gap-2 bg-white/70 backdrop-blur-md py-1.5 px-3 rounded-full border border-mac-rose/20 shadow-lg">
        {/* Spinning Disc visualizer */}
        <div className="relative w-8 h-8 flex items-center justify-center cursor-pointer" onClick={togglePlay}>
          <motion.div
            className={`w-7 h-7 rounded-full bg-gradient-to-r from-amber-400 via-yellow-200 to-amber-500 border border-amber-600/30 shadow-md flex items-center justify-center overflow-hidden`}
            animate={isPlaying ? { rotate: 360 } : { rotate: 0 }}
            transition={{
              repeat: isPlaying ? Infinity : 0,
              duration: 4,
              ease: 'linear',
            }}
          >
            {/* Grooves */}
            <div className="absolute inset-0.5 rounded-full border border-amber-950/10" />
            <div className="absolute inset-1.5 rounded-full border border-amber-950/10" />
            <div className="absolute inset-2.5 rounded-full border border-amber-950/15" />
            {/* Center Label */}
            <div className="w-2.5 h-2.5 rounded-full bg-mac-rose border border-amber-950/20" />
          </motion.div>

          {/* Central Play/Pause absolute icon */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            {isPlaying ? (
              <Pause size={10} className="text-amber-900/60" />
            ) : (
              <Play size={10} className="text-amber-950/80 ml-0.5" />
            )}
          </div>
        </div>

        {/* Info & volume */}
        <div className="flex flex-col text-left mr-1 select-none">
          <span className="text-[9px] uppercase tracking-wider text-mac-terracotta font-semibold leading-none">Música</span>
          <span className="text-[8px] text-amber-900/50 leading-none mt-0.5 truncate max-w-[65px] font-medium">
            {isPlaying ? 'Tocando valsa...' : 'Música de Fundo'}
          </span>
        </div>

        {/* Audio Mute toggle */}
        {isPlaying && (
          <button
            onClick={toggleMute}
            className="p-1 hover:bg-mac-rose/10 rounded-full transition-colors text-mac-terracotta/70 cursor-pointer"
          >
            {isMuted ? <VolumeX size={12} /> : <Volume2 size={12} />}
          </button>
        )}
      </div>

      {/* Floating Notes animation */}
      <AnimatePresence>
        {isPlaying &&
          notes.map((note) => (
            <motion.span
              key={note.id}
              className="absolute text-mac-terracotta/60 font-semibold text-xs pointer-events-none z-30"
              style={{ left: `${note.x}%`, top: '10px' }}
              initial={{ y: 0, opacity: 0, scale: 0.6 }}
              animate={{
                y: -60,
                x: Math.sin(note.id) * 15,
                opacity: [0, 0.9, 0],
                scale: [0.6, 1.1, 0.8],
              }}
              exit={{ opacity: 0 }}
              transition={{
                duration: note.duration,
                delay: note.delay,
                ease: 'easeOut',
              }}
            >
              {note.char}
            </motion.span>
          ))}
      </AnimatePresence>
    </div>
  );
}
