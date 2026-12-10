import React, { useState } from 'react';
import { Copy, Check, UserPlus, Users, Lock, Unlock } from 'lucide-react';
import { BEASTS } from '../data/gameData';
import { GoldCoinIcon } from './GoldCoinIcon';

interface FriendsTabProps {
  referralCount: number;
  onSimulateInvite: () => void;
}

export const FriendsTab: React.FC<FriendsTabProps> = ({ referralCount, onSimulateInvite }) => {
  const [copied, setCopied] = useState(false);

  const inviteUrl = 'https://t.me/PrehistoricBeastsBot?start=ref_alp_ecogenesis';
  const referralLockedBeasts = BEASTS.filter((b) => typeof b.referralRequired === 'number');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(inviteUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="h-full overflow-y-auto px-3 pt-3 pb-6 max-w-4xl mx-auto space-y-4">
      {/* Header Invite Banner */}
      <div className="obsidian-card-active rounded-2xl p-4 sm:p-5 space-y-3.5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-lg sm:text-xl font-display font-bold text-[#FCE38A]">
              Do&apos;stlarni taklif qiling
            </h2>
            <p className="text-xs text-[#B8AF9F] mt-1">
              Har bir taklif qilingan do&apos;st uchun +25,000 Alp Coin oling va noyob hayvonlarni
              oching.
            </p>
          </div>
          <div className="obsidian-hud rounded-xl px-3 py-2 text-center shrink-0">
            <div className="text-[10px] text-[#A89F91]">Do&apos;stlar</div>
            <div className="text-lg font-mono-num font-bold text-[#FCE38A]">{referralCount}</div>
          </div>
        </div>

        {/* Invite Link & Copy Action */}
        <div className="flex flex-col sm:flex-row gap-2">
          <div className="flex-1 rounded-xl bg-[#08090D] border border-[#D4AF37]/25 px-3 py-2.5 text-xs font-mono-num text-[#C9C1B4] truncate flex items-center">
            {inviteUrl}
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-[#1C1F2B] border border-[#D4AF37]/40 text-xs font-semibold text-[#FCE38A] flex items-center justify-center gap-2 hover:bg-[#252938] transition-colors shrink-0"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-400" />
                <span className="text-emerald-400">Nusxalandi!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>Havolani nusxalash</span>
              </>
            )}
          </button>
        </div>

        {/* Simulated Test Invite CTA */}
        <button
          type="button"
          onClick={onSimulateInvite}
          className="w-full min-h-[46px] rounded-xl px-4 py-2.5 bg-gradient-to-r from-[#B88D28] via-[#E4BA47] to-[#FCE38A] text-[#08090C] text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-lg shadow-[#D4AF37]/20 active:scale-[0.98] transition-transform"
        >
          <UserPlus className="w-4 h-4" />
          <span>+1 Do&apos;st taklif qilish (Test)</span>
          <span className="font-mono-num">· +25,000</span>
          <GoldCoinIcon size={16} />
        </button>
      </div>

      {/* 4 Referral-Locked Beasts Milestone Tracker */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-sm font-display font-bold text-[#F7E8C8]">
            Do&apos;stlar orqali ochiladigan noyob turlar
          </h3>
          <span className="text-xs font-mono-num text-[#A89F91] flex items-center gap-1">
            <Users className="w-3.5 h-3.5 text-[#D4AF37]" />
            {referralCount} / 10
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {referralLockedBeasts.map((beast) => {
            const req = beast.referralRequired || 0;
            const unlocked = referralCount >= req;
            const pct = Math.min(100, (referralCount / req) * 100);

            return (
              <div
                key={beast.id}
                className={`rounded-2xl p-3.5 ${
                  unlocked ? 'obsidian-card-active' : 'obsidian-card'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div>
                    <div className="text-sm font-display font-bold text-[#F7E8C8]">
                      {beast.name}
                    </div>
                    <div className="text-[11px] text-[#9A9183]">{beast.habitatNote}</div>
                  </div>
                  <div
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-mono-num font-semibold flex items-center gap-1 ${
                      unlocked
                        ? 'bg-emerald-950/60 text-emerald-400 border border-emerald-500/30'
                        : 'bg-[#090A0E] text-[#E4BA47] border border-[#D4AF37]/25'
                    }`}
                  >
                    {unlocked ? <Unlock className="w-3 h-3" /> : <Lock className="w-3 h-3" />}
                    <span>
                      {Math.min(referralCount, req)} / {req}
                    </span>
                  </div>
                </div>

                <div className="w-full h-2 rounded-full bg-[#090A0E] border border-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-[width] duration-300"
                    style={{
                      width: `${pct}%`,
                      background: unlocked
                        ? 'linear-gradient(90deg, #10B981, #34D399)'
                        : 'linear-gradient(90deg, #9A7B2C, #FCE38A)',
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
