'use client';

import { useEffect, useRef, useState } from 'react';

type Season = 'christmas' | 'newyear' | 'valentine';

const STORE_TIME_ZONE = 'America/New_York';

const SEASONS: Record<
  Season,
  { message: (year: number) => string; colors: string[]; pill: string; pillText: string }
> = {
  christmas: {
    message: () => 'Merry Christmas from Mobile Care',
    colors: ['#ffffff', '#eef6ff', '#dbeafe'],
    pill: '#b91c1c',
    pillText: '#ffffff',
  },
  newyear: {
    message: (year) => `Happy New Year ${year} from Mobile Care`,
    colors: ['#f5c542', '#fde68a', '#ffffff', '#d4a017'],
    pill: '#111827',
    pillText: '#f5c542',
  },
  valentine: {
    message: () => 'Happy Valentine\u2019s Week from Mobile Care',
    colors: ['#e11d48', '#fb7185', '#fda4af'],
    pill: '#be123c',
    pillText: '#ffffff',
  },
};

function storeDate(now: Date) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: STORE_TIME_ZONE,
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
  }).formatToParts(now);
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value);
  return { year: get('year'), month: get('month'), day: get('day') };
}

// Christmas: Dec 1 - Dec 25 11:59 PM. New Year: Dec 26 - Jan 7. Valentine: Feb 1 - Feb 14 (Eastern time).
function getSeason(now: Date): { season: Season; year: number } | null {
  const { year, month, day } = storeDate(now);
  if (month === 12 && day <= 25) return { season: 'christmas', year };
  if (month === 12 && day >= 26) return { season: 'newyear', year: year + 1 };
  if (month === 1 && day <= 7) return { season: 'newyear', year };
  if (month === 2 && day <= 14) return { season: 'valentine', year };
  return null;
}

function previewOverride(): Season | null {
  const value = new URLSearchParams(window.location.search).get('theme');
  return value === 'christmas' || value === 'newyear' || value === 'valentine' ? value : null;
}

type Particle = { x: number; y: number; r: number; vy: number; vx: number; phase: number; color: string; spin: number };

function drawHeart(ctx: CanvasRenderingContext2D, x: number, y: number, size: number) {
  ctx.beginPath();
  ctx.moveTo(x, y + size * 0.3);
  ctx.bezierCurveTo(x, y, x - size * 0.5, y, x - size * 0.5, y + size * 0.3);
  ctx.bezierCurveTo(x - size * 0.5, y + size * 0.6, x, y + size * 0.8, x, y + size);
  ctx.bezierCurveTo(x, y + size * 0.8, x + size * 0.5, y + size * 0.6, x + size * 0.5, y + size * 0.3);
  ctx.bezierCurveTo(x + size * 0.5, y, x, y, x, y + size * 0.3);
  ctx.fill();
}

function SeasonCanvas({ season }: { season: Season }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const { colors } = SEASONS[season];
    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    let frame = 0;

    const spawn = (anywhere: boolean): Particle => {
      const base =
        season === 'christmas'
          ? { r: 1 + Math.random() * 2.6, vy: 0.4 + Math.random() * 0.9 }
          : season === 'newyear'
            ? { r: 2 + Math.random() * 3, vy: 0.8 + Math.random() * 1.2 }
            : { r: 8 + Math.random() * 8, vy: 0.4 + Math.random() * 0.6 };
      return {
        x: Math.random() * width,
        y: anywhere ? Math.random() * height : -20,
        vx: (Math.random() - 0.5) * 0.4,
        phase: Math.random() * Math.PI * 2,
        spin: Math.random() * Math.PI,
        color: colors[Math.floor(Math.random() * colors.length)],
        ...base,
      };
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const density = season === 'valentine' ? 40000 : 14000;
      const count = Math.min(season === 'valentine' ? 18 : 60, Math.round((width * height) / density));
      particles = Array.from({ length: count }, () => spawn(true));
    };

    const tick = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.phase += 0.01;
        p.spin += 0.05;
        p.y += p.vy;
        p.x += p.vx + Math.sin(p.phase) * 0.35;
        if (p.y > height + 20) Object.assign(p, spawn(false));

        ctx.fillStyle = p.color;
        if (season === 'christmas') {
          ctx.globalAlpha = 0.7;
          ctx.shadowColor = 'rgba(148, 163, 184, 0.6)';
          ctx.shadowBlur = 2;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        } else if (season === 'newyear') {
          ctx.globalAlpha = 0.75;
          ctx.shadowBlur = 0;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.spin);
          ctx.fillRect(-p.r, -p.r / 2.5, p.r * 2, p.r / 1.25);
          ctx.restore();
        } else {
          ctx.globalAlpha = 0.45;
          ctx.shadowBlur = 0;
          drawHeart(ctx, p.x, p.y, p.r);
        }
      }
      ctx.globalAlpha = 1;
      frame = requestAnimationFrame(tick);
    };

    const onVisibility = () => {
      cancelAnimationFrame(frame);
      if (!document.hidden) frame = requestAnimationFrame(tick);
    };

    resize();
    frame = requestAnimationFrame(tick);
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [season]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60] h-full w-full"
    />
  );
}

export function SeasonalTheme() {
  const [active, setActive] = useState<{ season: Season; year: number } | null>(null);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const update = () => {
      const override = previewOverride();
      const now = new Date();
      if (override) {
        const { year, month } = storeDate(now);
        setActive({ season: override, year: override === 'newyear' && month === 12 ? year + 1 : year });
      } else {
        setActive(getSeason(now));
      }
    };
    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const bannerKey = active ? `seasonal-banner-${active.season}-${active.year}` : null;

  useEffect(() => {
    if (!bannerKey) return;
    if (sessionStorage.getItem(bannerKey)) {
      setDismissed(true);
      return;
    }
    const hide = window.setTimeout(() => {
      setDismissed(true);
      sessionStorage.setItem(bannerKey, '1');
    }, 8000);
    return () => window.clearTimeout(hide);
  }, [bannerKey]);

  const dismiss = () => {
    setDismissed(true);
    if (bannerKey) sessionStorage.setItem(bannerKey, '1');
  };

  if (!active) return null;
  const config = SEASONS[active.season];

  return (
    <>
      <SeasonCanvas season={active.season} />
      {!dismissed && (
        <div
          role="status"
          className="fixed bottom-4 right-4 z-[61] flex items-center gap-2 rounded-full border border-white/15 py-1.5 pl-3.5 pr-1.5 text-xs font-medium tracking-wide shadow-lg backdrop-blur-sm"
          style={{ backgroundColor: config.pill, color: config.pillText }}
        >
          <span>{config.message(active.year)}</span>
          <button
            type="button"
            onClick={dismiss}
            aria-label="Dismiss seasonal message"
            className="flex h-6 w-6 items-center justify-center rounded-full opacity-80 transition-opacity hover:opacity-100"
          >
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M4 4l8 8M12 4l-8 8" />
            </svg>
          </button>
        </div>
      )}
    </>
  );
}
