/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GuestMessage } from '../types';
import { MessageSquare, Plus, Check, Sparkles } from 'lucide-react';

const INITIAL_MESSAGES: GuestMessage[] = [
  {
    id: 'seed-1',
    name: 'Vanessa e Fernando (Pais)',
    relation: 'Pais',
    message: 'Nossa princesa completa 15 anos de pura luz e doçura. Que sua noite seja tão brilhante quanto seu lindo sorriso! Amamos você infinitamente. ❤️',
    date: '05/07/2026',
    color: 'bg-mac-rose/30 border-mac-rose/40',
  },
  {
    id: 'seed-2',
    name: 'Beatriz Costa',
    relation: 'Melhor Amiga',
    message: 'Isa, não vejo a hora de te ver de princesa, dançar a valsa e comemorar muito com você! Te amo mil, você merece o mundo! 👑✨',
    date: '08/07/2026',
    color: 'bg-mac-peach/40 border-mac-peach/60',
  },
  {
    id: 'seed-3',
    name: 'Tia Clarice',
    relation: 'Tia',
    message: 'Minha querida sobrinha Isabella, parece que foi ontem que você era uma garotinha correndo no quintal. Hoje, uma debutante linda e cheia de sonhos. Que Deus te abençoe!',
    date: '09/07/2026',
    color: 'bg-mac-coral/45 border-mac-coral/60',
  }
];

export default function GuestMessages() {
  const [messages, setMessages] = useState<GuestMessage[]>([]);
  const [showForm, setShowForm] = useState(false);
  
  const [name, setName] = useState('');
  const [relation, setRelation] = useState('Amigo(a)');
  const [messageText, setMessageText] = useState('');
  const [selectedColor, setSelectedColor] = useState('peach');

  const colorMapping: { [key: string]: { bg: string; border: string; value: string } } = {
    peach: {
      bg: 'bg-mac-peach/40',
      border: 'border-mac-peach/60',
      value: 'bg-mac-peach'
    },
    blush: {
      bg: 'bg-mac-rose/30',
      border: 'border-mac-rose/45',
      value: 'bg-mac-rose'
    },
    coral: {
      bg: 'bg-mac-coral/40',
      border: 'border-mac-coral/60',
      value: 'bg-mac-coral'
    },
    cream: {
      bg: 'bg-white/70',
      border: 'border-mac-rose/15',
      value: 'bg-mac-cream'
    }
  };

  useEffect(() => {
    const saved = localStorage.getItem('isabella_messages');
    if (saved) {
      setMessages(JSON.parse(saved));
    } else {
      setMessages(INITIAL_MESSAGES);
    }
  }, []);

  const handleAddMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !messageText.trim()) return;

    const chosenColorObj = colorMapping[selectedColor];
    const newMessage: GuestMessage = {
      id: Date.now().toString(),
      name: name.trim(),
      relation: relation.trim(),
      message: messageText.trim(),
      date: new Date().toLocaleDateString('pt-BR'),
      color: `${chosenColorObj.bg} ${chosenColorObj.border}`,
    };

    const updated = [newMessage, ...messages];
    setMessages(updated);
    localStorage.setItem('isabella_messages', JSON.stringify(updated));

    // Reset Form
    setName('');
    setMessageText('');
    setRelation('Amigo(a)');
    setShowForm(false);
  };

  return (
    <div className="w-full py-8 px-4" id="messages-section">
      <div className="text-center mb-6">
        <div className="flex items-center justify-center gap-1.5 mb-1 text-mac-terracotta">
          <MessageSquare size={18} className="opacity-80" />
          <span className="text-xs tracking-widest uppercase font-semibold">Mural de Afeto</span>
        </div>
        <h2 className="font-serif text-3xl text-mac-terracotta font-semibold">Mensagens de Carinho</h2>
        <div className="w-12 h-[2px] bg-mac-rose mx-auto mt-2 rounded-full" />
      </div>

      <div className="max-w-md mx-auto mb-5 text-center">
        {!showForm ? (
          <button
            onClick={() => setShowForm(true)}
            className="inline-flex items-center gap-1.5 py-2.5 px-5 rounded-full bg-mac-rose hover:bg-mac-coral text-white text-xs font-semibold uppercase tracking-wider transition-all shadow-md active:scale-98 cursor-pointer"
          >
            <Plus size={14} /> Deixar uma Mensagem
          </button>
        ) : (
          <motion.form
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            onSubmit={handleAddMessage}
            className="bg-white/45 backdrop-blur-md border border-mac-rose/25 rounded-3xl p-5 text-left space-y-3 shadow-lg"
          >
            <h4 className="font-serif text-base font-bold text-mac-terracotta mb-1 flex items-center gap-1.5">
              <Sparkles size={14} /> Escrever Recado
            </h4>

            {/* Input Name */}
            <div>
              <label htmlFor="msg-author" className="block text-[10px] uppercase tracking-wider font-semibold text-amber-900/50 mb-0.5">
                Seu Nome
              </label>
              <input
                id="msg-author"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex: Primo Ricardo"
                className="w-full text-xs py-2 px-3 rounded-xl border border-mac-rose/20 bg-white/70 focus:outline-none focus:border-mac-terracotta text-amber-950 font-medium"
              />
            </div>

            {/* Relation Input */}
            <div>
              <label htmlFor="msg-relation" className="block text-[10px] uppercase tracking-wider font-semibold text-amber-900/50 mb-0.5">
                Parentesco / Vínculo
              </label>
              <input
                id="msg-relation"
                type="text"
                required
                value={relation}
                onChange={(e) => setRelation(e.target.value)}
                placeholder="Ex: Tio, Amigo da escola, Prima"
                className="w-full text-xs py-2 px-3 rounded-xl border border-mac-rose/20 bg-white/70 focus:outline-none focus:border-mac-terracotta text-amber-950 font-medium"
              />
            </div>

            {/* Message Body */}
            <div>
              <label htmlFor="msg-content" className="block text-[10px] uppercase tracking-wider font-semibold text-amber-900/50 mb-0.5">
                Sua Mensagem
              </label>
              <textarea
                id="msg-content"
                rows={3}
                required
                maxLength={200}
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                placeholder="Escreva uma mensagem cheia de carinho (máx 200 caracteres)..."
                className="w-full text-xs py-2 px-3 rounded-xl border border-mac-rose/20 bg-white/70 focus:outline-none focus:border-mac-terracotta text-amber-950 font-medium resize-none"
              />
            </div>

            {/* Color Palette Selector */}
            <div>
              <span className="block text-[10px] uppercase tracking-wider font-semibold text-amber-900/50 mb-1.5">
                Escolha a cor do papel
              </span>
              <div className="flex gap-2">
                {Object.keys(colorMapping).map((cKey) => (
                  <button
                    key={cKey}
                    type="button"
                    onClick={() => setSelectedColor(cKey)}
                    className={`w-6 h-6 rounded-full border flex items-center justify-center transition-all ${
                      colorMapping[cKey].value
                    } ${selectedColor === cKey ? 'ring-2 ring-mac-terracotta scale-110' : 'border-mac-rose/10 opacity-75'}`}
                  >
                    {selectedColor === cKey && <Check size={10} className="text-amber-900" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Form actions */}
            <div className="flex gap-2 pt-2">
              <button
                type="submit"
                className="flex-1 py-2 px-3 bg-mac-terracotta hover:bg-mac-dusky text-white text-xs font-semibold uppercase tracking-wider rounded-xl shadow-md transition-all cursor-pointer text-center"
              >
                Publicar Recado
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="py-2 px-3 border border-mac-rose/10 bg-white/40 text-amber-950 text-xs font-semibold uppercase tracking-wider rounded-xl transition-all hover:bg-white/60 cursor-pointer"
              >
                Cancelar
              </button>
            </div>
          </motion.form>
        )}
      </div>

      {/* Message Cards Scroll Area */}
      <div className="max-w-md mx-auto h-[260px] overflow-y-auto pr-1 space-y-3 relative rounded-2xl scrollbar-thin">
        <AnimatePresence>
          {messages.map((msg, index) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: Math.min(index * 0.05, 0.4) }}
              className={`p-4 border rounded-2xl shadow-sm text-left relative overflow-hidden backdrop-blur-xs transition-transform hover:-translate-y-0.5 duration-200 ${msg.color}`}
            >
              {/* Note pin visual effect */}
              <div className="absolute top-1 left-1/2 -translate-x-1/2 w-3 h-3 bg-white/70 border border-amber-900/10 rounded-full shadow-inner flex items-center justify-center">
                <div className="w-1 h-1 bg-mac-rose rounded-full" />
              </div>

              <div className="flex items-center justify-between border-b border-amber-950/5 pb-1 mb-2 mt-1">
                <div>
                  <h5 className="font-serif text-xs font-bold text-amber-950">{msg.name}</h5>
                  <span className="text-[9px] uppercase tracking-widest text-amber-900/50 font-bold">{msg.relation}</span>
                </div>
                <span className="text-[8px] font-mono text-amber-900/40">{msg.date}</span>
              </div>
              <p className="text-[11px] text-amber-900/80 leading-relaxed font-sans italic">
                "{msg.message}"
              </p>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
