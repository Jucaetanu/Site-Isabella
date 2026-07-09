/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Gift as GiftIcon, Heart, Copy, Check, Gift, Sparkles, X } from 'lucide-react';

interface GiftItem {
  id: string;
  name: string;
  description: string;
  suggestedValue: number;
  icon: string;
}

const GIFTS: GiftItem[] = [
  {
    id: '1',
    name: 'Cota de Viagem de 15 Anos',
    description: 'Ajude Isabella a realizar sua viagem de sonhos e guardar lembranças incríveis.',
    suggestedValue: 150,
    icon: '✈️',
  },
  {
    id: '2',
    name: 'Dia de Princesa no Salão',
    description: 'Um dia inteiramente relaxante de cuidados, maquiagem e cabelo para a grande noite.',
    suggestedValue: 100,
    icon: '👑',
  },
  {
    id: '3',
    name: 'Buquê de 15 Rosas Brancas',
    description: 'Um clássico buquê de rosas para presentear e decorar essa comemoração memorável.',
    suggestedValue: 80,
    icon: '💐',
  },
  {
    id: '4',
    name: 'Sessão de Fotos do Ensaio',
    description: 'Ajude a cobrir as lentes que registraram esses instantes eternos de felicidade.',
    suggestedValue: 120,
    icon: '📸',
  },
  {
    id: '5',
    name: 'Álbum de Fotos com Capa de Linho',
    description: 'Para imprimir as fotos da festa e eternizar as memórias no papel.',
    suggestedValue: 200,
    icon: '📖',
  },
  {
    id: '6',
    name: 'Cota Livre de Aniversário',
    description: 'Deixe um presente de valor livre para que Isabella use na realização de seus projetos.',
    suggestedValue: 50,
    icon: '💖',
  }
];

export default function GiftRegistry() {
  const [selectedGift, setSelectedGift] = useState<GiftItem | null>(null);
  const [pixKey, setPixKey] = useState('isabellamacedo15@pix.com'); // Custom real-feeling placeholder
  const [copied, setCopied] = useState(false);

  const handleCopyPix = () => {
    navigator.clipboard.writeText(pixKey);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full py-8 px-4" id="gift-section">
      <div className="text-center mb-6">
        <div className="flex items-center justify-center gap-1.5 mb-1 text-mac-terracotta">
          <Heart size={18} className="opacity-80" />
          <span className="text-xs tracking-widest uppercase font-semibold">Lista de Mimos</span>
        </div>
        <h2 className="font-serif text-3xl text-mac-terracotta font-semibold">Sugestões de Presentes</h2>
        <div className="w-12 h-[2px] bg-mac-rose mx-auto mt-2 rounded-full" />
        <p className="text-xs text-amber-900/60 max-w-xs mx-auto mt-3 leading-relaxed">
          Sua presença é o maior presente! Caso deseje nos presentear de forma especial, selecionamos algumas opções de carinho virtuais em formato de Pix.
        </p>
      </div>

      {/* Grid of Virtual Gifts */}
      <div className="grid grid-cols-1 gap-3 max-w-md mx-auto">
        {GIFTS.map((gift) => (
          <div
            key={gift.id}
            className="flex items-center justify-between bg-white/45 backdrop-blur-md border border-mac-rose/20 rounded-2xl p-4 shadow-[0_4px_16px_rgba(253,213,206,0.1)] transition-all hover:bg-white/60 active:scale-99"
          >
            <div className="flex items-center gap-3 w-3/4">
              <span className="text-3xl p-1 bg-mac-rose/10 rounded-xl" role="img" aria-label={gift.name}>
                {gift.icon}
              </span>
              <div className="flex flex-col text-left">
                <h4 className="font-serif text-sm font-semibold text-amber-950 leading-tight">
                  {gift.name}
                </h4>
                <p className="text-[10px] text-amber-900/60 leading-tight mt-0.5 truncate">
                  {gift.description}
                </p>
                <span className="text-[10px] text-mac-terracotta font-bold mt-1">
                  Sugerido: R$ {gift.suggestedValue.toFixed(2)}
                </span>
              </div>
            </div>

            <button
              onClick={() => setSelectedGift(gift)}
              className="px-3.5 py-1.5 rounded-full bg-mac-rose hover:bg-mac-coral text-white text-[11px] font-semibold transition-colors shadow-sm cursor-pointer"
            >
              Presentear
            </button>
          </div>
        ))}
      </div>

      {/* Pix Modal Details */}
      <AnimatePresence>
        {selectedGift && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedGift(null)}
            className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white/95 border border-mac-rose/30 rounded-3xl p-5 max-w-sm w-full shadow-2xl relative"
            >
              <button
                onClick={() => setSelectedGift(null)}
                className="absolute top-4 right-4 text-amber-900/50 hover:text-amber-900"
              >
                <X size={18} />
              </button>

              <div className="text-center">
                <span className="text-3xl inline-block mb-2 p-3 bg-mac-rose/15 rounded-2xl">
                  {selectedGift.icon}
                </span>
                <h3 className="font-serif text-lg font-semibold text-mac-terracotta leading-snug">
                  {selectedGift.name}
                </h3>
                <p className="text-[11px] text-amber-900/60 mt-1 max-w-xs mx-auto">
                  {selectedGift.description}
                </p>

                <div className="my-4 p-3 bg-mac-cream rounded-2xl border border-mac-rose/20 relative flex flex-col items-center">
                  <span className="text-[10px] uppercase tracking-wider font-semibold text-amber-900/50 mb-1">
                    Valor Sugerido
                  </span>
                  <span className="font-serif text-2xl font-bold text-mac-terracotta">
                    R$ {selectedGift.suggestedValue.toFixed(2)}
                  </span>
                </div>

                {/* QR Code and Copy Key Area */}
                <div className="flex flex-col items-center gap-3">
                  {/* Decorative QR code */}
                  <div className="w-32 h-32 bg-white p-1.5 border border-mac-rose/20 rounded-2xl flex items-center justify-center relative group">
                    <svg
                      viewBox="0 0 100 100"
                      className="w-full h-full text-amber-950 opacity-80"
                      fill="currentColor"
                    >
                      {/* Fake QR code structure */}
                      <path d="M5,5 h20 v20 h-20 z M10,10 h10 v10 h-10 z M5,75 h20 v20 h-20 z M10,80 h10 v10 h-10 z M75,5 h20 v20 h-20 z M80,10 h10 v10 h-10 z" />
                      <path d="M35,15 h10 v10 h-10 z M45,35 h15 v15 h-15 z M15,45 h20 v10 h-20 z M65,45 h20 v15 h-20 z" />
                      <path d="M35,65 h15 v15 h-15 z M65,65 h15 v20 h-15 z M50,85 h10 v10 h-10 z M80,35 h10 v10 h-10 z" />
                    </svg>
                    <div className="absolute inset-0 bg-white/90 rounded-2xl flex flex-col items-center justify-center p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Sparkles size={16} className="text-mac-terracotta mb-1 animate-spin" />
                      <span className="text-[8px] text-amber-950 font-semibold uppercase leading-tight">Escaneie no App do seu Banco</span>
                    </div>
                  </div>

                  {/* Copy Pix Key Section */}
                  <div className="w-full flex flex-col gap-1.5 text-left">
                    <span className="text-[10px] uppercase tracking-wider font-semibold text-amber-900/50 block text-center">
                      Chave Pix (E-mail)
                    </span>
                    <div className="flex items-center gap-1.5 bg-mac-cream p-2 rounded-xl border border-mac-rose/10 w-full relative">
                      <span className="text-xs font-mono select-all text-amber-950 text-ellipsis overflow-hidden flex-1 pl-1">
                        {pixKey}
                      </span>
                      <button
                        onClick={handleCopyPix}
                        className="p-1.5 rounded-lg bg-mac-rose hover:bg-mac-coral text-white transition-colors cursor-pointer"
                      >
                        {copied ? <Check size={14} /> : <Copy size={14} />}
                      </button>
                    </div>
                    {copied && (
                      <span className="text-[10px] text-emerald-600 font-semibold text-center animate-pulse">
                        Chave Pix copiada com sucesso!
                      </span>
                    )}
                  </div>
                </div>

                <p className="text-[9px] text-amber-900/40 mt-4 leading-normal">
                  Após realizar a transferência Pix, Isabella receberá o carinho e poderá registrar o presente em suas comemorações. Muito obrigado! 🌸
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
