/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Check, Send, Sparkles } from 'lucide-react';

export default function RsvpForm() {
  const [name, setName] = useState('');
  const [companions, setCompanions] = useState('0');
  const [attending, setAttending] = useState<string>('yes');
  const [notes, setNotes] = useState('');
  const [hasRsvped, setHasRsvped] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState('5511999999999'); // Default placeholder, editable

  useEffect(() => {
    const saved = localStorage.getItem('isabella_rsvp');
    if (saved) {
      setHasRsvped(true);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    // Save to local storage for instant feedback
    localStorage.setItem(
      'isabella_rsvp',
      JSON.stringify({ name, companions, attending, notes, date: new Date().toLocaleDateString() })
    );
    setHasRsvped(true);

    // Format WhatsApp Message
    const emojiCheck = attending === 'yes' ? '✅' : '❌';
    const statusText = attending === 'yes' ? 'Confirmada!' : 'Infelizmente não poderei comparecer';
    
    let text = `Olá Isabella! 🌟\n\n`;
    text += `Gostaria de atualizar minha presença na sua festa de 15 anos:\n`;
    text += `👤 *Nome:* ${name}\n`;
    text += `${emojiCheck} *Presença:* ${statusText}\n`;
    
    if (attending === 'yes') {
      text += `👥 *Acompanhantes:* ${companions}\n`;
    }
    
    if (notes.trim()) {
      text += `💌 *Mensagem especial:* "${notes.trim()}"\n`;
    }
    
    text += `\nEnviado com muito carinho através do seu site! ✨`;

    const encodedText = encodeURIComponent(text);
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encodedText}`;
    
    // Open WhatsApp
    window.open(whatsappUrl, '_blank');
  };

  const handleReset = () => {
    localStorage.removeItem('isabella_rsvp');
    setHasRsvped(false);
  };

  return (
    <div className="w-full py-8 px-4" id="rsvp-section">
      <div className="max-w-md mx-auto bg-white/40 backdrop-blur-md border border-mac-rose/30 rounded-3xl p-5 shadow-[0_8px_32px_rgba(253,213,206,0.15)] relative overflow-hidden">
        {/* Subtle decorative background glow */}
        <div className="absolute top-0 right-0 w-24 h-24 bg-mac-peach/30 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-mac-blush/30 rounded-full blur-2xl pointer-events-none" />

        {hasRsvped ? (
          <div className="text-center py-6 animate-fade-in flex flex-col items-center">
            <div className="w-14 h-14 bg-emerald-50 border border-emerald-200 text-emerald-500 rounded-full flex items-center justify-center mb-4 shadow-sm">
              <Check size={28} />
            </div>
            <h3 className="font-serif text-2xl text-mac-terracotta font-semibold mb-2">Presença Confirmada!</h3>
            <p className="text-xs text-amber-900/60 max-w-xs leading-relaxed mb-5">
              Muito obrigado! O seu formulário foi salvo e a confirmação foi enviada para o WhatsApp de Isabella.
            </p>
            <button
              onClick={handleReset}
              className="text-[11px] underline text-mac-terracotta hover:text-mac-dusky font-medium cursor-pointer"
            >
              Deseja alterar as informações de confirmação?
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 relative">
            <div className="text-center mb-5">
              <span className="text-[10px] uppercase tracking-widest text-mac-terracotta/70 font-semibold flex items-center justify-center gap-1">
                <Sparkles size={12} /> R.S.V.P
              </span>
              <h3 className="font-serif text-2xl text-mac-terracotta font-semibold">Confirmar Presença</h3>
              <p className="text-[11px] text-amber-900/60 mt-1">
                Por favor, confirme até o dia 10 de Agosto de 2026.
              </p>
            </div>

            {/* Guest Name */}
            <div>
              <label htmlFor="guest-name" className="block text-[11px] uppercase tracking-wider font-semibold text-amber-900/60 mb-1">
                Seu Nome Completo
              </label>
              <input
                id="guest-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex: Maria Souza Silva"
                className="w-full text-xs py-2.5 px-4 rounded-xl border border-mac-rose/25 bg-white/75 focus:outline-none focus:border-mac-terracotta/50 focus:ring-1 focus:ring-mac-terracotta/20 transition-all text-amber-950 placeholder-amber-900/30 font-medium"
              />
            </div>

            {/* Attendance Toggle */}
            <div>
              <label className="block text-[11px] uppercase tracking-wider font-semibold text-amber-900/60 mb-1.5">
                Você comparecerá?
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  id="confirm-yes"
                  onClick={() => setAttending('yes')}
                  className={`py-2 px-3 text-xs rounded-xl border transition-all duration-200 font-semibold flex items-center justify-center gap-1.5 ${
                    attending === 'yes'
                      ? 'bg-mac-rose border-mac-rose text-white shadow-md'
                      : 'bg-white/60 border-mac-rose/10 text-amber-900/60 hover:bg-white/80'
                  }`}
                >
                  <Check size={14} className={attending === 'yes' ? 'opacity-100' : 'opacity-0'} />
                  Sim, irei! ✨
                </button>
                <button
                  type="button"
                  id="confirm-no"
                  onClick={() => setAttending('no')}
                  className={`py-2 px-3 text-xs rounded-xl border transition-all duration-200 font-semibold flex items-center justify-center gap-1.5 ${
                    attending === 'no'
                      ? 'bg-amber-900/20 border-amber-900/10 text-amber-950 shadow-md'
                      : 'bg-white/60 border-mac-rose/10 text-amber-900/60 hover:bg-white/80'
                  }`}
                >
                  <span className={attending === 'no' ? 'block' : 'hidden'}>✕</span>
                  Não poderei ir
                </button>
              </div>
            </div>

            {/* Companions Counter (only show if attending) */}
            {attending === 'yes' && (
              <div className="animate-fade-in">
                <label htmlFor="guest-companions" className="block text-[11px] uppercase tracking-wider font-semibold text-amber-900/60 mb-1">
                  Acompanhantes (além de você)
                </label>
                <select
                  id="guest-companions"
                  value={companions}
                  onChange={(e) => setCompanions(e.target.value)}
                  className="w-full text-xs py-2.5 px-4 rounded-xl border border-mac-rose/25 bg-white/75 focus:outline-none focus:border-mac-terracotta/50 transition-all text-amber-950 font-medium cursor-pointer"
                >
                  <option value="0">Nenhum acompanhante</option>
                  <option value="1">1 Acompanhante</option>
                  <option value="2">2 Acompanhantes</option>
                  <option value="3">3 Acompanhantes</option>
                  <option value="4">4 Acompanhantes</option>
                  <option value="5+">Mais de 4 acompanhantes</option>
                </select>
              </div>
            )}

            {/* Special Note */}
            <div>
              <label htmlFor="guest-notes" className="block text-[11px] uppercase tracking-wider font-semibold text-amber-900/60 mb-1">
                Recado para a Isabella (Opcional)
              </label>
              <textarea
                id="guest-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Escreva uma mensagem de aniversário ou carinho..."
                className="w-full text-xs py-2.5 px-4 rounded-xl border border-mac-rose/25 bg-white/75 focus:outline-none focus:border-mac-terracotta/50 focus:ring-1 focus:ring-mac-terracotta/20 transition-all text-amber-950 placeholder-amber-900/30 font-medium resize-none"
              />
            </div>

            {/* Custom Phone Settings (Collapsible, subtle for family admin) */}
            <div className="pt-2 border-t border-mac-rose/10 flex flex-col gap-1 text-[9px] text-amber-900/40">
              <label htmlFor="whatsapp-number-config" className="cursor-pointer hover:underline font-medium">
                ⚙️ Configurar celular de recebimento (atual: {phoneNumber})
              </label>
              <input
                id="whatsapp-number-config"
                type="text"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                className="hidden focus:block hover:block text-[9px] px-2 py-0.5 rounded border border-mac-rose/15 bg-white/40 max-w-[150px] outline-none text-amber-900"
                placeholder="Código + DDD + Número"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-3 px-4 rounded-2xl bg-mac-terracotta hover:bg-mac-dusky text-white text-xs font-semibold tracking-wider uppercase transition-all duration-300 shadow-[0_4px_16px_rgba(181,101,118,0.25)] flex items-center justify-center gap-2 cursor-pointer group active:scale-98"
            >
              <Send size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              Confirmar no WhatsApp
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
