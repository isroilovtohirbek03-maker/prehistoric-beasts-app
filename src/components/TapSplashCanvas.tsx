import React, { useEffect, useImperativeHandle, useRef } from 'react';
import { createPortal } from 'react-dom';

export interface TapSplashHandle {
  spawnTap: (clientX: number, clientY: number, amount: number, streak: number) => void;
}

interface SplashCoin {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  spinPhase: number;
  spinSpeed: number;
  tilt: number;
  life: number;
  maxLife: number;
}

interface SplashNumber {
  x: number;
  y: number;
  vx: number;
  vy: number;
  text: string;
  subText?: string;
  life: number;
  maxLife: number;
}

interface SplashRing {
  x: number;
  y: number;
  life: number;
  maxLife: number;
  maxRadius: number;
}

interface SplashSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  life: number;
  maxLife: number;
}

// Pre-render an ultra-crisp 96x96 metallic 24k Gold ALP Coin sprite once
function createCoinSprite(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 96;
  c.height = 96;
  const ctx = c.getContext('2d')!;
  const cx = 48;
  const cy = 48;

  // Outer 24k gold rim
  const rimGrad = ctx.createLinearGradient(8, 8, 88, 88);
  rimGrad.addColorStop(0, '#FFF8D6');
  rimGrad.addColorStop(0.28, '#FCE38A');
  rimGrad.addColorStop(0.62, '#D4AF37');
  rimGrad.addColorStop(1, '#FFF1B8');
  ctx.beginPath();
  ctx.arc(cx, cy, 44, 0, Math.PI * 2);
  ctx.fillStyle = rimGrad;
  ctx.fill();

  // Bevel inner ring
  ctx.beginPath();
  ctx.arc(cx, cy, 38, 0, Math.PI * 2);
  ctx.fillStyle = '#8B6215';
  ctx.fill();

  // Brushed gold-obsidian recessed face
  const faceGrad = ctx.createRadialGradient(cx - 8, cy - 12, 4, cx, cy, 35);
  faceGrad.addColorStop(0, '#FFE999');
  faceGrad.addColorStop(0.45, '#E5AC34');
  faceGrad.addColorStop(0.85, '#9A6C14');
  faceGrad.addColorStop(1, '#684408');
  ctx.beginPath();
  ctx.arc(cx, cy, 35, 0, Math.PI * 2);
  ctx.fillStyle = faceGrad;
  ctx.fill();

  // Inner embossed ring
  ctx.beginPath();
  ctx.arc(cx, cy, 29, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(255, 248, 210, 0.72)';
  ctx.lineWidth = 2.2;
  ctx.stroke();

  // Embossed geometric "A" ALP emblem
  ctx.fillStyle = '#FFF9DF';
  ctx.shadowColor = 'rgba(70, 42, 0, 0.65)';
  ctx.shadowBlur = 4;
  ctx.shadowOffsetY = 2;
  ctx.beginPath();
  ctx.moveTo(cx, 22);
  ctx.lineTo(cx + 19, 66);
  ctx.lineTo(cx + 10, 66);
  ctx.lineTo(cx + 6, 56);
  ctx.lineTo(cx - 6, 56);
  ctx.lineTo(cx - 10, 66);
  ctx.lineTo(cx - 19, 66);
  ctx.closePath();
  ctx.fill();

  // Inner A cutout triangle
  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 0;
  ctx.fillStyle = '#A87416';
  ctx.beginPath();
  ctx.moveTo(cx, 35);
  ctx.lineTo(cx + 4.5, 48);
  ctx.lineTo(cx - 4.5, 48);
  ctx.closePath();
  ctx.fill();

  // Specular shine highlight
  const shine = ctx.createLinearGradient(14, 10, 64, 54);
  shine.addColorStop(0, 'rgba(255, 255, 255, 0.42)');
  shine.addColorStop(0.5, 'rgba(255, 255, 255, 0)');
  ctx.beginPath();
  ctx.arc(cx, cy, 44, 0, Math.PI * 2);
  ctx.fillStyle = shine;
  ctx.fill();

  return c;
}

export const TapSplashCanvas = React.forwardRef<TapSplashHandle>((_, ref) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const coinsRef = useRef<SplashCoin[]>([]);
  const numbersRef = useRef<SplashNumber[]>([]);
  const ringsRef = useRef<SplashRing[]>([]);
  const sparksRef = useRef<SplashSpark[]>([]);
  const spriteRef = useRef<HTMLCanvasElement | null>(null);

  useImperativeHandle(ref, () => ({
    spawnTap(clientX: number, clientY: number, amount: number, streak: number) {
      // 1. Parabolic splashing Gold ALP Coins (10 coins per tap scattering outward + upward)
      const count = 10;
      for (let i = 0; i < count; i++) {
        const spread = -Math.PI / 2 + ((i / (count - 1)) - 0.5) * 2.15 + (Math.random() - 0.5) * 0.35;
        const speed = 260 + Math.random() * 340;
        coinsRef.current.push({
          x: clientX + (Math.random() - 0.5) * 14,
          y: clientY + (Math.random() - 0.5) * 14,
          vx: Math.cos(spread) * speed,
          vy: Math.sin(spread) * speed - 90,
          size: 26 + Math.random() * 14,
          spinPhase: Math.random() * Math.PI * 2,
          spinSpeed: 10 + Math.random() * 10,
          tilt: (Math.random() - 0.5) * 0.55,
          life: 0,
          maxLife: 0.78 + Math.random() * 0.32,
        });
      }
      if (coinsRef.current.length > 180) {
        coinsRef.current.splice(0, coinsRef.current.length - 180);
      }

      // 2. Golden & Cyan Sparkle Burst
      for (let i = 0; i < 12; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = 120 + Math.random() * 260;
        sparksRef.current.push({
          x: clientX,
          y: clientY,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 40,
          size: 2.2 + Math.random() * 2.8,
          color: i % 3 === 0 ? '#00E5FF' : '#FCE38A',
          life: 0,
          maxLife: 0.42 + Math.random() * 0.25,
        });
      }
      if (sparksRef.current.length > 160) {
        sparksRef.current.splice(0, sparksRef.current.length - 160);
      }

      // 3. Expanding Impact Ring
      ringsRef.current.push({
        x: clientX,
        y: clientY,
        life: 0,
        maxLife: 0.44,
        maxRadius: 68,
      });

      // 4. Crisp Floating +Tap Amount Number
      numbersRef.current.push({
        x: clientX + (Math.random() - 0.5) * 20,
        y: clientY - 18,
        vx: (Math.random() - 0.5) * 32,
        vy: -175,
        text: `+${amount}`,
        subText: streak > 1 && streak % 5 === 0 ? `×${streak}` : undefined,
        life: 0,
        maxLife: 0.92,
      });
      if (numbersRef.current.length > 32) {
        numbersRef.current.splice(0, numbersRef.current.length - 32);
      }
    },
  }));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (!spriteRef.current) {
      spriteRef.current = createCoinSprite();
    }

    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
    };
    resize();
    window.addEventListener('resize', resize);

    let rafId = 0;
    let lastTime = performance.now();

    const loop = (now: number) => {
      const dt = Math.min(0.04, (now - lastTime) / 1000);
      lastTime = now;

      const ctx = canvas.getContext('2d');
      if (ctx) {
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

        // Update & draw shockwave rings
        const rings = ringsRef.current;
        for (let i = rings.length - 1; i >= 0; i--) {
          const r = rings[i];
          r.life += dt;
          if (r.life >= r.maxLife) {
            rings.splice(i, 1);
            continue;
          }
          const p = r.life / r.maxLife;
          const ease = 1 - Math.pow(1 - p, 3);
          const radius = 12 + ease * r.maxRadius;
          ctx.save();
          ctx.globalAlpha = (1 - p) * 0.9;
          ctx.lineWidth = 3 * (1 - p * 0.5);
          ctx.strokeStyle = '#FCE38A';
          ctx.shadowColor = '#00E5FF';
          ctx.shadowBlur = 14;
          ctx.beginPath();
          ctx.arc(r.x, r.y, radius, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }

        // Update & draw sparks
        const sparks = sparksRef.current;
        for (let i = sparks.length - 1; i >= 0; i--) {
          const s = sparks[i];
          s.life += dt;
          if (s.life >= s.maxLife) {
            sparks.splice(i, 1);
            continue;
          }
          s.vy += 420 * dt;
          s.x += s.vx * dt;
          s.y += s.vy * dt;
          const alpha = 1 - s.life / s.maxLife;
          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.fillStyle = s.color;
          ctx.shadowColor = s.color;
          ctx.shadowBlur = 8;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // Update & draw spinning parabolic 3D Gold ALP Coins
        const coins = coinsRef.current;
        const coinSprite = spriteRef.current;
        for (let i = coins.length - 1; i >= 0; i--) {
          const c = coins[i];
          c.life += dt;
          if (c.life >= c.maxLife) {
            coins.splice(i, 1);
            continue;
          }
          c.vy += 1180 * dt; // natural gravity pull
          c.x += c.vx * dt;
          c.y += c.vy * dt;
          c.spinPhase += c.spinSpeed * dt;

          const p = c.life / c.maxLife;
          const alpha = p < 0.7 ? 1 : 1 - (p - 0.7) / 0.3;
          const scaleX = Math.max(0.18, Math.abs(Math.cos(c.spinPhase)));

          if (coinSprite) {
            ctx.save();
            ctx.globalAlpha = alpha;
            ctx.translate(c.x, c.y);
            ctx.rotate(c.tilt);
            ctx.scale(scaleX, 1);
            ctx.shadowColor = 'rgba(245, 176, 65, 0.75)';
            ctx.shadowBlur = 10;
            ctx.drawImage(coinSprite, -c.size / 2, -c.size / 2, c.size, c.size);
            ctx.restore();
          }
        }

        // Update & draw crisp bold +Tap numbers
        const nums = numbersRef.current;
        for (let i = nums.length - 1; i >= 0; i--) {
          const n = nums[i];
          n.life += dt;
          if (n.life >= n.maxLife) {
            nums.splice(i, 1);
            continue;
          }
          n.x += n.vx * dt;
          n.y += n.vy * dt;
          n.vy *= 0.965;

          const p = n.life / n.maxLife;
          const alpha = p < 0.62 ? 1 : 1 - (p - 0.62) / 0.38;
          const popScale = p < 0.14 ? 0.85 + (p / 0.14) * 0.32 : 1.17 - p * 0.18;

          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.translate(n.x, n.y);
          ctx.scale(popScale, popScale);
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.font = '800 34px "JetBrains Mono", monospace';
          ctx.lineWidth = 5;
          ctx.strokeStyle = 'rgba(8, 10, 14, 0.92)';
          ctx.strokeText(n.text, 0, 0);
          ctx.shadowColor = 'rgba(245, 176, 65, 0.95)';
          ctx.shadowBlur = 16;
          ctx.fillStyle = '#FFF8D6';
          ctx.fillText(n.text, 0, 0);

          if (n.subText) {
            ctx.font = '700 15px "JetBrains Mono", monospace';
            ctx.shadowColor = 'rgba(0, 229, 255, 0.9)';
            ctx.fillStyle = '#00E5FF';
            ctx.fillText(n.subText, 0, -28);
          }
          ctx.restore();
        }
      }

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[9999]"
      aria-hidden="true"
    />,
    document.body
  );
});

TapSplashCanvas.displayName = 'TapSplashCanvas';
