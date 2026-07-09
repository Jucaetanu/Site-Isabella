/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isCompleted: boolean;
}

export default function Countdown() {
  const targetDate = new Date('2026-08-21T20:00:00');

  const calculateTimeLeft = (): TimeLeft => {
    const now = new Date();
    const difference = targetDate.getTime() - now.getTime();
    
    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, isCompleted: true };
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
      isCompleted: false,
    };
  };

  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatNumber = (num: number) => {
    return num < 10 ? `0${num}` : num;
  };

  return (
    <div className="w-full flex flex-col items-center justify-center my-6 py-4 px-3" id="countdown-section">
      <h3 className="text-xs uppercase tracking-widest text-mac-terracotta/70 font-semibold mb-3">
        Contagem Regressiva para o Grande Dia
      </h3>
      
      {timeLeft.isCompleted ? (
        <div className="text-center p-4 bg-white/40 backdrop-blur-md rounded-2xl border border-mac-rose/30 animate-pulse">
          <p className="font-serif text-lg text-mac-terracotta font-semibold">
            ✨ Chegou o momento especial! ✨
          </p>
          <p className="text-xs text-amber-800/60 mt-1">
            Seja muito bem-vindo à celebração de 15 anos da Isabella!
          </p>
        </div>
      ) : (
        <div className="flex justify-center items-center gap-2.5 max-w-sm w-full">
          {/* Days */}
          <div className="flex-1 flex flex-col items-center bg-white/45 backdrop-blur-md border border-mac-rose/20 rounded-2xl py-3 px-1 shadow-[0_4px_12px_rgba(253,213,206,0.1)]">
            <span className="font-serif text-2xl md:text-3xl text-mac-terracotta font-bold">
              {formatNumber(timeLeft.days)}
            </span>
            <span className="text-[10px] uppercase tracking-wider text-amber-900/50 mt-1">
              Dias
            </span>
          </div>

          <div className="text-mac-terracotta/40 font-bold text-lg animate-pulse">:</div>

          {/* Hours */}
          <div className="flex-1 flex flex-col items-center bg-white/45 backdrop-blur-md border border-mac-rose/20 rounded-2xl py-3 px-1 shadow-[0_4px_12px_rgba(253,213,206,0.1)]">
            <span className="font-serif text-2xl md:text-3xl text-mac-terracotta font-bold">
              {formatNumber(timeLeft.hours)}
            </span>
            <span className="text-[10px] uppercase tracking-wider text-amber-900/50 mt-1">
              Horas
            </span>
          </div>

          <div className="text-mac-terracotta/40 font-bold text-lg animate-pulse">:</div>

          {/* Minutes */}
          <div className="flex-1 flex flex-col items-center bg-white/45 backdrop-blur-md border border-mac-rose/20 rounded-2xl py-3 px-1 shadow-[0_4px_12px_rgba(253,213,206,0.1)]">
            <span className="font-serif text-2xl md:text-3xl text-mac-terracotta font-bold">
              {formatNumber(timeLeft.minutes)}
            </span>
            <span className="text-[10px] uppercase tracking-wider text-amber-900/50 mt-1">
              Minutos
            </span>
          </div>

          <div className="text-mac-terracotta/40 font-bold text-lg animate-pulse">:</div>

          {/* Seconds */}
          <div className="flex-1 flex flex-col items-center bg-white/55 backdrop-blur-md border border-mac-rose/30 rounded-2xl py-3 px-1 shadow-[0_4px_12px_rgba(253,213,206,0.15)]">
            <span className="font-serif text-2xl md:text-3xl text-mac-terracotta font-bold tabular-nums">
              {formatNumber(timeLeft.seconds)}
            </span>
            <span className="text-[10px] uppercase tracking-wider text-amber-900/50 mt-1">
              Segundos
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
