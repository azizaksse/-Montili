import {useEffect, useRef, type ReactNode} from 'react';
import {isStill} from './still';
import strips from '../strips.json';
import type {VideoId} from '../content';

/* Every silent clip lives in one of two strips (public/videos/strip-0.mp4, strip-1.mp4), side by side.
   Only those two films ever play; each tile on the page draws its own part of the frame.
   So all tiles move together, however many there are, and phones stay cool.
   A strip loads when one of its tiles is on screen and rests when none is. */
const W = 324, H = 576;
type Tile = {canvas: HTMLCanvasElement; at: number};
type Strip = {film: HTMLVideoElement; seen: Set<Tile>; ticking: boolean};
const live: (Strip | undefined)[] = [];
let listening = false;

const draw = (s: Strip, t: Tile) => {
  if (s.film.readyState < 2) return;
  if (t.canvas.width !== W) { t.canvas.width = W; t.canvas.height = H; }
  t.canvas.getContext('2d')?.drawImage(s.film, t.at * W + 1, 0, W - 2, H, 0, 0, W, H);
  t.canvas.style.opacity = '1';
};
const tick = (s: Strip) => {
  if (s.ticking) return;
  s.ticking = true;
  const next = () => {
    if (s.film.paused) { s.ticking = false; return; }
    for (const t of s.seen) draw(s, t);
    if ('requestVideoFrameCallback' in s.film) s.film.requestVideoFrameCallback(next); else requestAnimationFrame(next);
  };
  next();
};
const update = () => {
  live.forEach((s, i) => {
    if (!s) return;
    if (s.seen.size && !listening) {
      if (!s.film.src) s.film.src = `/videos/strip-${i}.mp4`;
      if (s.film.paused) s.film.play().catch(() => {});
    } else if (!s.film.paused) s.film.pause();
  });
};
const strip = (i: number): Strip => {
  const had = live[i];
  if (had) return had;
  const film = document.createElement('video');
  film.muted = film.loop = film.playsInline = true;
  film.setAttribute('muted', '');
  film.setAttribute('playsinline', '');
  film.preload = 'none';
  film.tabIndex = -1;
  film.setAttribute('aria-hidden', 'true');
  film.style.cssText = 'position:fixed;left:0;top:0;width:2px;height:2px;opacity:0.01;pointer-events:none;z-index:-1';
  document.body.append(film);
  const s: Strip = {film, seen: new Set(), ticking: false};
  film.addEventListener('playing', () => tick(s));
  return (live[i] = s);
};
export const setListening = (on: boolean) => { listening = on; update(); };

/** Silent looping clip that moves only while it is on screen. */
export const SilentVideo = ({id, eager}: {id: VideoId; eager?: boolean}) => {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const n = strips.findIndex((ids) => ids.includes(id));
    if (!canvas || n < 0 || isStill()) return;
    const s = strip(n);
    const tile: Tile = {canvas, at: strips[n].indexOf(id)};
    const o = new IntersectionObserver((es) => {
      if (es[es.length - 1].isIntersecting) { s.seen.add(tile); draw(s, tile); }
      else { s.seen.delete(tile); canvas.width = canvas.height = 0; }
      update();
    });
    o.observe(canvas);
    return () => { o.disconnect(); s.seen.delete(tile); update(); };
  }, [id]);
  return (
    <>
      <img src={`/posters/${id}.jpg`} alt="" width={360} height={640} loading={eager ? 'eager' : 'lazy'} decoding="async" className="absolute inset-0 h-full w-full object-cover" />
      <canvas ref={ref} width={0} height={0} aria-hidden="true" className="absolute inset-0 h-full w-full opacity-0 transition-opacity duration-300" />
    </>
  );
};

export const Phone = ({children, className = '', round = 'rounded-[34px]'}: {children: ReactNode; className?: string; round?: string}) => (
  <div className={`relative aspect-[9/16] overflow-hidden ${round} border-[5px] border-white bg-white shadow-phone ${className}`}>{children}</div>
);
