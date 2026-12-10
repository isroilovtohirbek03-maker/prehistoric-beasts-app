export interface TelegramWebApp {
  initData?: string;
  initDataUnsafe?: {
    user?: {
      id: number;
      first_name?: string;
      last_name?: string;
      username?: string;
    };
    start_param?: string;
  };
  ready?: () => void;
  expand?: () => void;
  openTelegramLink?: (url: string) => void;
}

declare global {
  interface Window {
    Telegram?: {
      WebApp?: TelegramWebApp;
    };
  }
}

const PERSISTENT_UID_KEY = 'alp_eco_genesis_uid_v1';

export function resolveTelegramUserId(): string {
  const tgId = window.Telegram?.WebApp?.initDataUnsafe?.user?.id;
  if (tgId) {
    const str = String(tgId);
    try {
      localStorage.setItem(PERSISTENT_UID_KEY, str);
    } catch {
      // ignore
    }
    return str;
  }

  try {
    const existing = localStorage.getItem(PERSISTENT_UID_KEY);
    if (existing) return existing;
    const generated = String(Math.floor(100_000_000 + Math.random() * 899_999_999));
    localStorage.setItem(PERSISTENT_UID_KEY, generated);
    return generated;
  } catch {
    return '748291045';
  }
}

export function getTelegramStartParam(): string | null {
  const tgParam = window.Telegram?.WebApp?.initDataUnsafe?.start_param;
  if (tgParam) return tgParam;

  try {
    const params = new URLSearchParams(window.location.search);
    return params.get('tgWebAppStartParam') || params.get('startapp') || params.get('start');
  } catch {
    return null;
  }
}

export function parseVerifiedReferrerId(startParam: string | null, selfUserId: string): string | null {
  if (!startParam) return null;
  const trimmed = startParam.trim();
  if (!trimmed.startsWith('ref_')) return null;
  const refId = trimmed.slice(4).trim();
  if (!refId || refId === selfUserId) return null;
  return refId;
}

export function buildReferralLink(userId: string): string {
  return `https://t.me/EcoGenesisAlp_bot?startapp=ref_${userId}`;
}

export function openTelegramShareSheet(referralLink: string): boolean {
  const shareText =
    "Prehistoric Beasts Tap: Eco-Genesis o'yiniga qo'shiling! Qadimiy va noyob jonzotlarni asrab Alp Coin ishlang.";
  const shareUrl = `https://t.me/share/url?url=${encodeURIComponent(
    referralLink
  )}&text=${encodeURIComponent(shareText)}`;

  const tg = window.Telegram?.WebApp;
  if (tg?.openTelegramLink) {
    tg.openTelegramLink(shareUrl);
    return true;
  }

  // Browser fallback when outside Telegram WebApp container
  try {
    window.location.assign(shareUrl);
    return true;
  } catch {
    return false;
  }
}
