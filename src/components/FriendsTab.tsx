import React, { useState } from 'react';
import { Copy, Check, Send, Users, Lock, Unlock, ShieldCheck } from 'lucide-react';
import { BEASTS } from '../data/gameData';
import { buildReferralLink, openTelegramShareSheet } from '../utils/telegram';
import { GoldCoinIcon } from './GoldCoinIcon';

interface FriendsTabProps {
  userId: string;
  referralCount: number;
}

export const FriendsTab: React.FC<FriendsTabProps> = ({ userId, referralCount }) => {
  const [copied, setCopied] = useState(false);

  const inviteUrl = buildReferralLink(userId);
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

  const handleTelegramShare = () => {
    openTelegramShareSheet(inviteUrl);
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
              Har bir haqiqiy taklif qilingan do&apos;st uchun +25,000 Alp Coin oling va noyob
              hayvonlarni oching.
            </p>
          </div>
          <div className="obsidian-hud rounded-xl px-3 py-2 text-center shrink-0">
            <div className="text-[10px] text-[#A89F91]">Do&apos;stlar</div>
            <div className="text-lg font-mono-num font-bold text-[#FCE38A]">{referralCount}</div>
          </div>
        </div>

        {/* Official Telegram Referral Link & Copy Action */}
        <div className="flex flex-col sm:flex-row gap-2">
          <div className="flex-1 rounded-xl bg-[#08090D] border border-[#D4AF37]/25 px-3 py-2.5 text-xs font-mono-num text-[#C9C1B4] truncate flex items-center">
            {inviteUrl}
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-[#1C1F2B] border border-[#D4AF37]/40 text-xs font-semibold text-[#FCE38A] whitespace-nowrap flex items-center justify-center gap-2 hover:bg-[#252938] transition-colors shrink-0"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="text-emerald-400">Nusxalandi!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 shrink-0" />
                <span>Havolani nusxalash</span>
              </>
            )}
          </button>
        </div>

        {/* Authentic Telegram Native Share Sheet CTA */}
        <button
          type="button"
          onClick={handleTelegramShare}
          className="w-full min-h-[48px] rounded-xl px-4 py-2.5 bg-gradient-to-r from-[#B88D28] via-[#E4BA47] to-[#FCE38A] text-[#08090C] text-xs sm:text-sm font-bold whitespace-nowrap flex items-center justify-center gap-2 shadow-lg shadow-[#D4AF37]/20 active:scale-[0.98] transition-transform"
        >
          <Send className="w-4 h-4 shrink-0" />
          <span>Do&apos;stlarga yuborish (Telegram)</span>
          <span className="font-mono-num">· +25K</span>
          <GoldCoinIcon size={16} />
        </button>

        {/* Verified Telegram start_param note */}
        <div className="flex items-center gap-2 text-[11px] text-[#9A9183] pt-0.5">
          <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>
            Faqat Telegram <span className="font-mono-num text-[#C9C1B4]">start_param</span> orqali
            tasdiqlangan takliflar hisobga olinadi.
          </span>
        </div>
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
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-mono-num font-semibold flex items-center gap-1 whitespace-nowrap ${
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
