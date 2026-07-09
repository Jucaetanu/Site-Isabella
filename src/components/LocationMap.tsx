/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { MapPin, Calendar, Clock, Navigation } from 'lucide-react';

export default function LocationMap() {
  const dateFormatted = 'Sexta-feira, 21 de Agosto de 2026';
  const timeFormatted = 'Às 20:00 Horas';
  const venueName = 'RECANTO VIP';
  const address = 'Clique no botão abaixo para conferir a localização exata no mapa e planejar sua rota!';
  const mapsUrl = 'https://share.google/1vSNli1O7FI6HUxTw';

  return (
    <div className="w-full py-8 px-4" id="location-section">
      <div className="text-center mb-6">
        <div className="flex items-center justify-center gap-1.5 mb-1 text-mac-terracotta">
          <MapPin size={18} className="opacity-80" />
          <span className="text-xs tracking-widest uppercase font-semibold">Onde e Quando</span>
        </div>
        <h2 className="font-serif text-3xl text-mac-terracotta font-semibold">Local do Evento</h2>
        <div className="w-12 h-[2px] bg-mac-rose mx-auto mt-2 rounded-full" />
      </div>

      <div className="max-w-md mx-auto bg-white/45 backdrop-blur-md border border-mac-rose/25 rounded-3xl p-5 shadow-[0_8px_24px_rgba(253,213,206,0.1)] flex flex-col gap-5">
        {/* Date & Time Indicators */}
        <div className="grid grid-cols-2 gap-3">
          <div className="flex flex-col items-center p-3 bg-mac-cream rounded-2xl border border-mac-rose/10 text-center">
            <Calendar size={18} className="text-mac-terracotta mb-1.5 opacity-80" />
            <span className="text-[9px] uppercase tracking-wider text-amber-900/50 font-bold">Data</span>
            <span className="text-[11px] font-semibold text-amber-950 mt-0.5 leading-tight">21.AGO.2026</span>
            <span className="text-[9px] text-amber-900/60 mt-0.5 leading-none">Sexta-feira</span>
          </div>

          <div className="flex flex-col items-center p-3 bg-mac-cream rounded-2xl border border-mac-rose/10 text-center">
            <Clock size={18} className="text-mac-terracotta mb-1.5 opacity-80" />
            <span className="text-[9px] uppercase tracking-wider text-amber-900/50 font-bold">Horário</span>
            <span className="text-[11px] font-semibold text-amber-950 mt-0.5 leading-tight">20:00h</span>
            <span className="text-[9px] text-amber-900/60 mt-0.5 leading-none">Recepção</span>
          </div>
        </div>

        {/* Address card */}
        <div className="text-center p-4 bg-white/70 border border-mac-rose/15 rounded-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-mac-rose via-mac-peach to-mac-rose" />
          
          <h4 className="font-serif text-base font-bold text-mac-terracotta mb-1">
            {venueName}
          </h4>
          <p className="text-xs text-amber-950/80 max-w-xs mx-auto leading-relaxed">
            {address}
          </p>
          <div className="mt-3.5 flex justify-center">
            <div className="inline-flex items-center gap-1.5 py-1 px-3 bg-mac-peach/40 rounded-full text-[10px] text-mac-terracotta font-semibold">
              <MapPin size={10} /> Traje: Social Completo 👗👔
            </div>
          </div>
        </div>

        {/* Visual Map Layout Graphic */}
        <div className="h-28 bg-mac-cream rounded-2xl border border-mac-rose/15 relative overflow-hidden flex items-center justify-center p-4">
          {/* Faux map road line art SVGs */}
          <svg className="absolute inset-0 w-full h-full text-mac-rose/15 opacity-70 pointer-events-none" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M-10,30 Q80,20 180,90 T400,20" />
            <path d="M100,-20 V120" />
            <path d="M220,-20 Q190,40 280,120" />
            <circle cx="210" cy="55" r="30" strokeDasharray="3,3" />
          </svg>

          {/* Central Pulsing Marker */}
          <div className="relative z-10 flex flex-col items-center">
            <div className="w-9 h-9 bg-mac-rose text-white rounded-full flex items-center justify-center shadow-lg animate-bounce border-2 border-white">
              <MapPin size={18} />
            </div>
            <div className="absolute top-7 w-5 h-1.5 bg-black/10 rounded-full blur-[1px] animate-pulse" />
          </div>

          <div className="absolute bottom-2 right-2 bg-white/80 backdrop-blur-sm px-2 py-0.5 rounded text-[8px] text-amber-900/50 font-bold uppercase tracking-wider">
            Mapa Ilustrativo
          </div>
        </div>

        {/* Directions Action Button */}
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-3 px-4 rounded-2xl bg-mac-rose hover:bg-mac-coral text-white text-xs font-semibold tracking-wider uppercase transition-all duration-300 shadow-[0_4px_16px_rgba(252,180,162,0.2)] flex items-center justify-center gap-2 group cursor-pointer active:scale-98"
        >
          <Navigation size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          Como Chegar (Google Maps)
        </a>
      </div>
    </div>
  );
}
