import React, { useEffect, useState } from 'react';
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
  const [selectedLevel, setSelectedLevel] = useState<number>(currentStage.level);

  useEffect(() => {
    if (isOpen) {
      setSelectedLevel(currentStage.level);
    }
  }, [isOpen, currentStage.level]);

  if (!isOpen) return null;

  const previewStage =
    HERO_STAGES.find((s) => s.level === selectedLevel) || currentStage;
  const previewUnlocked = effectiveCoins >= previewStage.minCoins;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/80 p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg max-h-[90vh] obsidian-card-active rounded-t-3xl sm:rounded-3xl flex flex-col overflow-hidden"
      >
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#D4AF37]/20 shrink-0">
          <div className="flex items-center gap-2.5">
            <Shield className="w-5 h-5 text-[#F5B041]" />
            <div>
              <h2 className="text-base font-display font-bold text-[#FCE38A]">
                7 Bosqichli Qahramon Evolyutsiyasi
              </h2>
              <p className="text-[11px] text-[#A89F91]">
                Har bir daraja qahramon ko‘rinishi va daromadni kuchaytiradi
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

        {/* Selected Stage Spotlight */}
        <div className="px-4 py-3 border-b border-[#D4AF37]/15 bg-[#0A0C12] flex items-center gap-3.5 shrink-0">
          <div
            className="relative w-20 h-[106px] rounded-2xl overflow-hidden shrink-0 border bg-[#0D1017]"
            style={{
              borderColor: `${previewStage.armorPalette.primary}bb`,
              boxShadow: `0 0 22px ${previewStage.armorPalette.glow}38`,
            }}
          >
            <img
              src={previewStage.portraitUrl}
              alt={previewStage.uzbekTitle}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono-num text-[#00E5FF]">
                Daraja {previewStage.level} / 7
              </span>
              {previewStage.level === currentStage.level && (
                <span className="px-1.5 py-0.5 rounded bg-[#00E5FF]/15 border border-[#00E5FF]/45 text-[10px] font-semibold text-[#00E5FF]">
                  Faol
                </span>
              )}
            </div>
            <div className="text-sm sm:text-base font-display font-bold text-[#FCE38A] truncate mt-0.5">
              {previewStage.title}
            </div>
            <p className="text-xs text-[#C4BCB0] line-clamp-2 mt-0.5">
              {previewStage.armorPalette.description}
            </p>
            <div className="flex items-center justify-between text-xs mt-2">
              <span className="font-mono-num text-[#A89F91]">
                {previewUnlocked ? 'Ochilgan' : `Talab: ${formatCompactCoins(previewStage.minCoins)}`}
              </span>
              <span className="font-mono-num font-bold text-[#FCE38A]">
                {previewStage.bonusLabel}
              </span>
            </div>
          </div>
        </div>

        {/* All 7 Hero Images List */}
        <div className="overflow-y-auto p-4 space-y-2.5">
          {HERO_STAGES.map((stage) => {
            const unlocked = effectiveCoins >= stage.minCoins;
            const isCurrent = stage.level === currentStage.level;
            const isSelected = stage.level === selectedLevel;
            return (
              <button
                key={stage.level}
                type="button"
                onClick={() => setSelectedLevel(stage.level)}
                className={`w-full text-left rounded-2xl p-3 border transition-colors ${
                  isSelected
                    ? 'bg-[#201A10] border-[#F5B041]/85 shadow-[0_0_20px_rgba(245,176,65,0.16)]'
                    : unlocked
                    ? 'bg-[#11131B] border-[#F5B041]/30 hover:border-[#F5B041]/55'
                    : 'bg-[#090A0E] border-white/10 opacity-85 hover:opacity-100'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className="relative w-12 h-16 rounded-xl overflow-hidden shrink-0 border bg-[#0D1017]"
                      style={{ borderColor: `${stage.armorPalette.primary}99` }}
                    >
                      <img
                        src={stage.portraitUrl}
                        alt={stage.uzbekTitle}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-center"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <div className="text-sm font-display font-bold text-[#F7E8C8] truncate">
                          {stage.uzbekTitle}
                        </div>
                        {isCurrent && (
                          <span className="shrink-0 px-1.5 py-0.5 rounded bg-[#00E5FF]/15 border border-[#00E5FF]/50 text-[10px] font-semibold text-[#00E5FF]">
                            Faol
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-[#A89F91] line-clamp-2">
                        {stage.armorPalette.description}
                      </div>
                    </div>
                  </div>
                  {unlocked ? (
                    <CheckCircle2 className="w-4 h-4 text-[#00E5FF] shrink-0" />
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
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
