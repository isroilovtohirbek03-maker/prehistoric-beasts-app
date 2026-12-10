import React from 'react';
import { X, Shield, CheckCircle2, Lock } from 'lucide-react';
import { HERO_STAGES, formatCompactCoins } from '../data/gameData';
import { HeroStage } from '../types/game';

interface EvolutionModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentStage: HeroStage;
  effectiveCoins: number;
}

export const EvolutionModal: React.FC<EvolutionModalProps> = ({
  isOpen,
  onClose,
  currentStage,
  effectiveCoins,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/80 p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg max-h-[86vh] obsidian-card-active rounded-t-3xl sm:rounded-3xl flex flex-col overflow-hidden"
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#D4AF37]/20">
          <div className="flex items-center gap-2.5">
            <Shield className="w-5 h-5 text-[#FCE38A]" />
            <div>
              <h2 className="text-base font-display font-bold text-[#FCE38A]">
                7 Bosqichli Qahramon Evolyutsiyasi
              </h2>
              <p className="text-[11px] text-[#A89F91]">
                Har bir daraja zirh va daromad koeffitsiyentini kuchaytiradi
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Yopish"
            className="w-10 h-10 rounded-xl bg-[#12141C] border border-white/10 flex items-center justify-center text-[#C9C1B4] hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto p-4 space-y-2.5">
          {HERO_STAGES.map((stage) => {
            const unlocked = effectiveCoins >= stage.minCoins;
            const isCurrent = stage.level === currentStage.level;
            return (
              <div
                key={stage.level}
                className={`rounded-2xl p-3.5 border transition-colors ${
                  isCurrent
                    ? 'bg-[#241D0F] border-[#FCE38A]/70'
                    : unlocked
                    ? 'bg-[#11131B] border-[#D4AF37]/30'
                    : 'bg-[#090A0E] border-white/10 opacity-75'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="w-3 h-3 rounded-full shrink-0"
                      style={{ backgroundColor: stage.armorPalette.glow }}
                    />
                    <div>
                      <div className="text-sm font-display font-bold text-[#F7E8C8]">
                        {stage.uzbekTitle}
                      </div>
                      <div className="text-[11px] text-[#A89F91]">
                        {stage.armorPalette.description}
                      </div>
                    </div>
                  </div>
                  {unlocked ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  ) : (
                    <Lock className="w-4 h-4 text-[#7D7569] shrink-0" />
                  )}
                </div>

                <div className="mt-2.5 flex items-center justify-between text-xs pt-2 border-t border-white/5">
                  <span className="font-mono-num text-[#B8AF9F]">
                    Talab: {formatCompactCoins(stage.minCoins)} tanga
                  </span>
                  <span className="font-mono-num font-semibold text-[#FCE38A]">
                    {stage.bonusLabel}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
