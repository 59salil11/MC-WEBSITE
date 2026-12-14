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

const svgCursor = (svg: string, hotspot: number) =>
  `url("data:image/svg+xml,${encodeURIComponent(svg)}") ${hotspot} ${hotspot}, pointer`;

const CURSORS: Record<Season, string> = {
  christmas: svgCursor(
    '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><rect x="13" y="3" width="6" height="5" rx="1" fill="#d4a017" stroke="#7c5a00"/><circle cx="16" cy="19" r="11" fill="#c81e1e" stroke="#fff" stroke-width="1.5"/><path d="M8 17c3 2 13 2 16 0" stroke="#f5c542" stroke-width="2" fill="none"/><circle cx="12" cy="15" r="2" fill="#fff" opacity=".7"/></svg>',
    16,
  ),
  newyear: svgCursor(
    '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><path d="M16 2l4 9 10 1-7.5 7 2 10-8.5-5-8.5 5 2-10L2 12l10-1z" fill="#f5c542" stroke="#7c5a00" stroke-width="1.5" stroke-linejoin="round"/></svg>',
    16,
  ),
  valentine: svgCursor(
    '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><path d="M16 28S3 20 3 11a6.5 6.5 0 0 1 13-2 6.5 6.5 0 0 1 13 2c0 9-13 17-13 17z" fill="#e11d48" stroke="#fff" stroke-width="1.5"/></svg>',
    16,
  ),
};

const LIGHT_COLORS: Record<Season, string[]> = {
  christmas: ['#ef4444', '#22c55e', '#f5c542', '#3b82f6'],
  newyear: ['#f5c542', '#ffffff', '#fde68a'],
  valentine: ['#e11d48', '#fb7185', '#ffffff'],
};

function LightStrip({ season }: { season: Season }) {
  const colors = LIGHT_COLORS[season];
  return (
    <div
      aria-hidden="true"
      className="seasonal-lights pointer-events-none fixed inset-x-0 top-0 z-[61] flex h-2 justify-between overflow-hidden px-2"
    >
      {Array.from({ length: 40 }, (_, i) => (
        <span
          key={i}
          className="seasonal-bulb mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full"
          style={{
            backgroundColor: colors[i % colors.length],
            boxShadow: `0 0 6px 1px ${colors[i % colors.length]}`,
            animationDelay: `${(i % 4) * 0.4}s`,
          }}
        />
      ))}
    </div>
  );
}

const HANGING = [
  { side: 'left', offset: 1, length: 44, delay: 0 },
  { side: 'left', offset: 14, length: 70, delay: 0.7 },
  { side: 'right', offset: 1, length: 58, delay: 0.3 },
  { side: 'right', offset: 14, length: 36, delay: 1.1 },
] as const;

function Ornament({ season, color }: { season: Season; color: string }) {
  if (season === 'christmas') {
    return (
      <svg width="14" height="18" viewBox="0 0 14 18">
        <rect x="5" y="0" width="4" height="3" rx="0.5" fill="#d4a017" />
        <circle cx="7" cy="10.5" r="6.5" fill={color} />
        <path d="M1.5 10c2.5 1.6 8.5 1.6 11 0" stroke="#f5c542" strokeWidth="1" fill="none" />
        <circle cx="4.8" cy="8.3" r="1.3" fill="#ffffff" opacity="0.6" />
      </svg>
    );
  }
  if (season === 'newyear') {
    return (
      <svg width="16" height="16" viewBox="0 0 32 32">
        <path
          d="M16 2l4 9 10 1-7.5 7 2 10-8.5-5-8.5 5 2-10L2 12l10-1z"
          fill={color}
          stroke="#7c5a00"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg width="16" height="15" viewBox="0 0 32 30">
      <path d="M16 28S3 20 3 11a6.5 6.5 0 0 1 13-2 6.5 6.5 0 0 1 13 2c0 9-13 17-13 17z" fill={color} />
    </svg>
  );
}

function HangingDecor({ season }: { season: Season }) {
  const colors =
    season === 'christmas'
      ? ['#c81e1e', '#15803d', '#d4a017', '#1d4ed8']
      : season === 'newyear'
        ? ['#f5c542', '#fde68a', '#d4a017', '#f5c542']
        : ['#e11d48', '#fb7185', '#be123c', '#fda4af'];
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[61] hidden lg:block">
      {HANGING.map((item, i) => (
        <div
          key={i}
          className="seasonal-swing absolute top-0 flex flex-col items-center"
          style={{ [item.side]: item.offset, animationDelay: `${item.delay}s` }}
        >
          <span className="w-px" style={{ height: item.length, backgroundColor: 'rgba(148, 163, 184, 0.6)' }} />
          <Ornament season={season} color={colors[i]} />
        </div>
      ))}
    </div>
  );
}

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

type Particle = {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  phase: number;
  color: string;
  spin: number;
  kind: 'dot' | 'flake' | 'sparkle';
};

type SparkShape = 'dot' | 'flake' | 'heart' | 'star';

type Spark = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  decay: number;
  size: number;
  gravity: number;
  spin: number;
  color: string;
  shape: SparkShape;
};

const INTERACTION_SHAPE: Record<Season, SparkShape> = {
  christmas: 'flake',
  newyear: 'star',
  valentine: 'heart',
};

function drawFlake(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, angle: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.lineWidth = 1.1;
  ctx.lineCap = 'round';
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    ctx.rotate(Math.PI / 3);
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -size);
    ctx.moveTo(0, -size * 0.55);
    ctx.lineTo(-size * 0.25, -size * 0.75);
    ctx.moveTo(0, -size * 0.55);
    ctx.lineTo(size * 0.25, -size * 0.75);
  }
  ctx.stroke();
  ctx.restore();
}

function drawSparkle(ctx: CanvasRenderingContext2D, x: number, y: number, size: number) {
  ctx.beginPath();
  ctx.moveTo(x, y - size);
  ctx.quadraticCurveTo(x, y, x + size, y);
  ctx.quadraticCurveTo(x, y, x, y + size);
  ctx.quadraticCurveTo(x, y, x - size, y);
  ctx.quadraticCurveTo(x, y, x, y - size);
  ctx.fill();
}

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
    let sparks: Spark[] = [];
    let frame = 0;
    let lastBurst = 0;

    const spawn = (anywhere: boolean): Particle => {
      const roll = Math.random();
      let base: Pick<Particle, 'r' | 'vy' | 'kind'>;
      if (season === 'christmas') {
        base =
          roll < 0.22
            ? { r: 5 + Math.random() * 5, vy: 0.5 + Math.random() * 0.6, kind: 'flake' }
            : { r: 1 + Math.random() * 2.6, vy: 0.4 + Math.random() * 0.9, kind: 'dot' };
      } else if (season === 'newyear') {
        base =
          roll < 0.2
            ? { r: 3 + Math.random() * 3, vy: 0.5 + Math.random() * 0.6, kind: 'sparkle' }
            : { r: 2 + Math.random() * 3, vy: 0.8 + Math.random() * 1.2, kind: 'dot' };
      } else {
        base =
          roll < 0.35
            ? { r: 2.5 + Math.random() * 3, vy: -(0.3 + Math.random() * 0.5), kind: 'sparkle' }
            : { r: 8 + Math.random() * 9, vy: -(0.35 + Math.random() * 0.6), kind: 'dot' };
      }
      const rising = base.vy < 0;
      return {
        x: Math.random() * width,
        y: anywhere ? Math.random() * height : rising ? height + 20 : -20,
        vx: (Math.random() - 0.5) * 0.4,
        phase: Math.random() * Math.PI * 2,
        spin: Math.random() * Math.PI,
        color: colors[Math.floor(Math.random() * colors.length)],
        ...base,
      };
    };

    const burst = () => {
      const cx = width * (0.15 + Math.random() * 0.7);
      const cy = height * (0.15 + Math.random() * 0.35);
      const color = colors[Math.floor(Math.random() * colors.length)];
      const count = 46;
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2;
        const speed = 1.6 + Math.random() * 1.6;
        sparks.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          decay: 0.012,
          size: 1.6,
          gravity: 0.035,
          spin: 0,
          color,
          shape: 'dot',
        });
      }
    };

    const accentColors = LIGHT_COLORS[season];
    const shape = INTERACTION_SHAPE[season];
    const rises = season === 'valentine';
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    let lastTrail = 0;

    const pickAccent = () => accentColors[Math.floor(Math.random() * accentColors.length)];

    const capSparks = () => {
      if (sparks.length > 500) sparks.splice(0, sparks.length - 500);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!finePointer) return;
      const now = performance.now();
      if (now - lastTrail < 45) return;
      lastTrail = now;
      sparks.push({
        x: event.clientX,
        y: event.clientY,
        vx: (Math.random() - 0.5) * 0.6,
        vy: rises ? -0.5 : 0.5,
        life: 1,
        decay: 0.028,
        size: shape === 'heart' ? 3 + Math.random() * 2 : 2.5 + Math.random() * 2,
        gravity: 0,
        spin: Math.random() * Math.PI,
        color: shape === 'flake' ? '#ffffff' : pickAccent(),
        shape,
      });
      capSparks();
    };

    const onPointerDown = (event: PointerEvent) => {
      const count = 16;
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2 + Math.random() * 0.3;
        const speed = 1.6 + Math.random() * 1.8;
        sparks.push({
          x: event.clientX,
          y: event.clientY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          decay: 0.022,
          size: 3 + Math.random() * 3,
          gravity: rises ? -0.03 : 0.05,
          spin: Math.random() * Math.PI,
          color: i % 3 === 0 && shape === 'flake' ? '#ffffff' : pickAccent(),
          shape: i % 2 === 0 ? shape : 'dot',
        });
      }
      capSparks();
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const density = season === 'valentine' ? 26000 : 11000;
      const count = Math.min(season === 'valentine' ? 32 : 85, Math.round((width * height) / density));
      particles = Array.from({ length: count }, () => spawn(true));
    };

    const tick = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      if (season === 'newyear' && time - lastBurst > 1600) {
        burst();
        lastBurst = time;
      }

      for (const s of sparks) {
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.97;
        s.vy = s.vy * 0.97 + s.gravity;
        s.life -= s.decay;
        s.spin += 0.05;
        ctx.globalAlpha = Math.max(0, s.life) * 0.9;
        ctx.fillStyle = s.color;
        ctx.strokeStyle = s.color;
        if (s.shape === 'flake') {
          ctx.shadowColor = 'rgba(100, 116, 139, 0.7)';
          ctx.shadowBlur = 2;
          drawFlake(ctx, s.x, s.y, s.size, s.spin);
        } else if (s.shape === 'heart') {
          ctx.shadowBlur = 0;
          drawHeart(ctx, s.x, s.y - s.size, s.size * 2);
        } else if (s.shape === 'star') {
          ctx.shadowBlur = 0;
          drawSparkle(ctx, s.x, s.y, s.size);
        } else {
          ctx.shadowBlur = 0;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.size === 1.6 ? 1.6 : s.size * 0.45, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      sparks = sparks.filter((s) => s.life > 0);

      for (const p of particles) {
        p.phase += 0.01;
        p.spin += p.kind === 'flake' ? 0.008 : 0.05;
        p.y += p.vy;
        p.x += p.vx + Math.sin(p.phase) * 0.35;
        if (p.y > height + 20 || p.y < -30) Object.assign(p, spawn(false));

        ctx.fillStyle = p.color;
        ctx.strokeStyle = p.color;
        if (p.kind === 'flake') {
          ctx.globalAlpha = 0.75;
          ctx.shadowColor = 'rgba(148, 163, 184, 0.6)';
          ctx.shadowBlur = 2;
          drawFlake(ctx, p.x, p.y, p.r, p.spin);
        } else if (p.kind === 'sparkle') {
          ctx.globalAlpha = 0.4 + Math.abs(Math.sin(p.phase * 4)) * 0.5;
          ctx.shadowBlur = 0;
          drawSparkle(ctx, p.x, p.y, p.r);
        } else if (season === 'christmas') {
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
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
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

function useRemaining(target: number | null) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (target === null) return;
    setNow(Date.now());
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, [target]);
  return target === null ? null : Math.max(0, target - now);
}

function Countdown({ remaining, year }: { remaining: number; year: number }) {
  const total = Math.floor(remaining / 1000);
  const units = [
    { label: 'days', value: Math.floor(total / 86400) },
    { label: 'hrs', value: Math.floor((total % 86400) / 3600) },
    { label: 'min', value: Math.floor((total % 3600) / 60) },
    { label: 'sec', value: total % 60 },
  ];
  return (
    <div className="flex flex-col gap-1" role="timer" aria-label={`Countdown to New Year ${year}`}>
      <span className="text-[10px] font-semibold uppercase tracking-[0.2em] opacity-80">
        Countdown to {year}
      </span>
      <div className="flex items-end gap-2.5">
        {units.map((unit) => (
          <div key={unit.label} className="flex items-baseline gap-0.5">
            <span className="text-lg font-semibold leading-none tabular-nums">
              {String(unit.value).padStart(2, '0')}
            </span>
            <span className="text-[10px] opacity-70">{unit.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SeasonalTheme() {
  const [active, setActive] = useState<{ season: Season; year: number } | null>(null);
  const [dismissed, setDismissed] = useState(false);

  // Midnight Eastern (EST, UTC-5) on Jan 1 of the upcoming year.
  const countdownYear =
    active?.season === 'newyear' ? active.year : active?.season === 'christmas' ? active.year + 1 : null;
  const countdownTarget =
    countdownYear !== null ? Date.parse(`${countdownYear}-01-01T00:00:00-05:00`) : null;
  const remaining = useRemaining(countdownTarget);
  const counting = remaining !== null && remaining > 0;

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

  const bannerKey = active
    ? `seasonal-banner-${active.season}-${active.year}${counting ? '-countdown' : ''}`
    : null;

  useEffect(() => {
    if (!bannerKey) return;
    if (sessionStorage.getItem(bannerKey)) {
      setDismissed(true);
      return;
    }
    setDismissed(false);
    if (counting) return;
    const hide = window.setTimeout(() => {
      setDismissed(true);
      sessionStorage.setItem(bannerKey, '1');
    }, 8000);
    return () => window.clearTimeout(hide);
  }, [bannerKey, counting]);

  const dismiss = () => {
    setDismissed(true);
    if (bannerKey) sessionStorage.setItem(bannerKey, '1');
  };

  if (!active) return null;
  const config = SEASONS[active.season];

  return (
    <>
      <style>{`
        @media (hover: hover) and (pointer: fine) {
          a:hover, button:hover, [role="button"]:hover, summary:hover, label[for]:hover {
            cursor: ${CURSORS[active.season]};
          }
        }
        @keyframes seasonal-twinkle { 0%, 100% { opacity: 1 } 50% { opacity: .35 } }
        .seasonal-bulb { animation: seasonal-twinkle 1.6s ease-in-out infinite; }
        @keyframes seasonal-swing { 0%, 100% { transform: rotate(-5deg) } 50% { transform: rotate(5deg) } }
        .seasonal-swing { transform-origin: top center; animation: seasonal-swing 3.2s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { .seasonal-bulb, .seasonal-swing { animation: none; } }
      `}</style>
      <LightStrip season={active.season} />
      <HangingDecor season={active.season} />
      <SeasonCanvas season={active.season} />
      {!dismissed && (
        <div
          role={counting ? undefined : 'status'}
          className={`fixed bottom-4 right-4 z-[61] flex items-center gap-2 border border-white/15 text-xs font-medium tracking-wide shadow-lg backdrop-blur-sm ${
            counting ? 'items-start rounded-2xl py-2.5 pl-4 pr-1.5' : 'rounded-full py-1.5 pl-3.5 pr-1.5'
          }`}
          style={{ backgroundColor: config.pill, color: config.pillText }}
        >
          {counting ? (
            <Countdown remaining={remaining ?? 0} year={countdownYear ?? active.year} />
          ) : (
            <span>{config.message(active.year)}</span>
          )}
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
