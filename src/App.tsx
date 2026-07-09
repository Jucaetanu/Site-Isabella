/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Calendar, Heart, MapPin, Sparkles, MessageCircle, ArrowDown } from 'lucide-react';
import Countdown from './components/Countdown';
import RsvpForm from './components/RsvpForm';
import GiftRegistry from './components/GiftRegistry';
import LocationMap from './components/LocationMap';
import MusicPlayer from './components/MusicPlayer';
import FloatingDecorations from './components/FloatingDecorations';
import GuestMessages from './components/GuestMessages';
import BottomGarden from './components/BottomGarden';

export default function App() {
  // Embossed luxury white floral wallpaper SVG pattern
  const embossedPattern = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180' viewBox='0 0 180 180'%3E%3Cpath d='M90 10 Q105 40 90 70 Q75 40 90 10 Z' fill='%23fcd5ce' fill-opacity='0.08'/%3E%3Cpath d='M90 70 Q120 85 150 70 Q120 55 90 70 Z' fill='%23fcd5ce' fill-opacity='0.08'/%3E%3Cpath d='M90 70 Q60 55 30 70 Q60 85 90 70 Z' fill='%23fcd5ce' fill-opacity='0.08'/%3E%3Cpath d='M90 70 Q105 100 90 130 Q75 100 90 70 Z' fill='%23fcd5ce' fill-opacity='0.08'/%3E%3Ccircle cx='90' cy='70' r='8' fill='%23c5a880' fill-opacity='0.12'/%3E%3Ccircle cx='10' cy='10' r='1.5' fill='%23c5a880' fill-opacity='0.15'/%3E%3Ccircle cx='170' cy='170' r='1.5' fill='%23c5a880' fill-opacity='0.15'/%3E%3Cpath d='M20,140 Q35,150 20,160 Q5,150 20,140 Z' fill='%23fcd5ce' fill-opacity='0.06'/%3E%3C/svg%3E")`;

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div 
      className="min-h-screen relative overflow-x-hidden selection:bg-mac-rose selection:text-white"
      style={{ 
        backgroundImage: embossedPattern,
        backgroundColor: '#FFF5F7' 
      }}
    >
      {/* Interactive Background Music Player */}
      <MusicPlayer />

      {/* Interactive Floating Decorations (Butterflies & Petals) */}
      <FloatingDecorations />

      {/* Hero Section */}
      <header className="relative pt-16 pb-10 px-4 flex flex-col items-center justify-center text-center">
        {/* Sparkle decorative icons */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="text-gold flex items-center justify-center gap-1.5 mb-2.5"
        >
          <Sparkles size={16} className="animate-pulse" />
          <span className="text-[10px] uppercase tracking-[0.25em] font-semibold text-mac-terracotta/70">Convite Especial</span>
          <Sparkles size={16} className="animate-pulse" />
        </motion.div>

        {/* Small introductory subtitle */}
        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-xs text-amber-900/50 uppercase tracking-widest font-medium mb-1"
        >
          Quinze Anos de
        </motion.p>

        {/* Isabella Macedo calligraphy name */}
        <motion.h1 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, type: 'spring', stiffness: 50 }}
          className="font-script text-6xl text-mac-terracotta leading-tight drop-shadow-sm select-none"
        >
          Isabella Macedo
        </motion.h1>

        {/* Delicate cursive secondary script */}
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="font-luxury text-xl text-gold mt-1"
        >
          Meus 15 Anos
        </motion.p>

        {/* Elegant Portrait Frame */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="relative w-52 h-72 my-8 rounded-t-full overflow-hidden border-3 border-gold/40 shadow-xl"
        >
          <img
            src="https://images.unsplash.com/photo-1549064492-ccf362c255cd?auto=format&fit=crop&q=80&w=800"
            alt="Isabella Macedo"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          {/* Subtle gold overlay border */}
          <div className="absolute inset-0 rounded-t-full border border-white/20 pointer-events-none" />
          {/* Sparkling badge at the corner */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-white/70 backdrop-blur-sm py-1 px-3 rounded-full border border-mac-rose/30 shadow-sm flex items-center gap-1">
            <span className="text-[9px] uppercase tracking-wider text-mac-terracotta font-bold">21.AGO.2026</span>
          </div>
        </motion.div>

        {/* 3 Main Quick Action Buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="flex flex-col gap-2.5 w-full max-w-xs mt-3 px-2 z-30 relative"
        >
          {/* Button 1: Confirmar Presença */}
          <button
            onClick={() => scrollToSection('rsvp-section')}
            className="py-3 px-4 rounded-2xl bg-mac-terracotta hover:bg-mac-dusky text-white text-xs font-semibold tracking-wider uppercase transition-all duration-300 shadow-[0_4px_16px_rgba(181,101,118,0.25)] flex items-center justify-center gap-2 cursor-pointer active:scale-98"
          >
            <MessageCircle size={14} />
            Confirmar Presença
          </button>

          {/* Button 2: Presentes & Button 3: Localização grouped */}
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => scrollToSection('gift-section')}
              className="py-2.5 px-3 rounded-xl bg-white/60 hover:bg-white/90 text-amber-950 border border-mac-rose/20 text-xs font-semibold tracking-wider uppercase transition-all duration-200 shadow-sm cursor-pointer flex items-center justify-center gap-1.5 active:scale-98"
            >
              <Heart size={12} className="text-mac-terracotta" />
              Presentes
            </button>
            <button
              onClick={() => scrollToSection('location-section')}
              className="py-2.5 px-3 rounded-xl bg-white/60 hover:bg-white/90 text-amber-950 border border-mac-rose/20 text-xs font-semibold tracking-wider uppercase transition-all duration-200 shadow-sm cursor-pointer flex items-center justify-center gap-1.5 active:scale-98"
            >
              <MapPin size={12} className="text-mac-terracotta" />
              Localização
            </button>
          </div>
        </motion.div>

        {/* Prompt to scroll down */}
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="mt-10 flex flex-col items-center gap-1 cursor-pointer opacity-45"
          onClick={() => scrollToSection('countdown-container')}
        >
          <span className="text-[8px] uppercase tracking-widest text-amber-900 font-bold">Role para Ver Mais</span>
          <ArrowDown size={12} className="text-amber-900" />
        </motion.div>
      </header>

      {/* Countdown Wrapper */}
      <section id="countdown-container" className="px-4">
        <Countdown />
      </section>

      {/* Warm Welcome Quote / Intro */}
      <section className="py-8 px-4 text-center max-w-sm mx-auto">
        <div className="bg-white/20 backdrop-blur-xs p-5 rounded-3xl border border-mac-rose/10 shadow-xs relative">
          {/* Quote Mark */}
          <span className="absolute -top-3 left-4 text-4xl text-mac-rose/40 font-serif leading-none select-none">“</span>
          <p className="font-serif italic text-xs leading-relaxed text-amber-950/80">
            Há momentos na vida em que o tempo parece parar e os sonhos ganham asas. Celebrar meus 15 anos é festejar a vida, a amizade e o amor junto com as pessoas que tornam minha jornada tão especial. Espero você para compartilhar esse conto de fadas comigo!
          </p>
          <span className="absolute -bottom-7 right-4 text-4xl text-mac-rose/40 font-serif leading-none select-none">”</span>
          <p className="font-script text-3xl text-mac-terracotta mt-3.5 leading-none">Isabella</p>
        </div>
      </section>

      {/* Location Details Section */}
      <section id="location-container">
        <LocationMap />
      </section>

      {/* Gift Registry Section */}
      <section id="gift-container">
        <GiftRegistry />
      </section>

      {/* Guest Message Wall (Interactive Board) */}
      <section id="messages-container">
        <GuestMessages />
      </section>

      {/* RSVP RSVP Section */}
      <section id="rsvp-container">
        <RsvpForm />
      </section>

      {/* Bottom Garden Decorative Footer (with flowers & butterflies) */}
      <BottomGarden />
    </div>
  );
}
