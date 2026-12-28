import {useEffect, useRef, useState} from 'react';
import {m} from 'framer-motion';
import {videos, type VideoId} from '../content';
import {Phone, SilentVideo, setListening} from '../components/Phone';
import {Rise, Title} from '../components/motion';
import {Pause, Play, Spark} from '../components/icons';

const Card = ({id, label, on, toggle}: {id: VideoId; label: string; on: boolean; toggle: () => void}) => {
  const box = useRef<HTMLButtonElement>(null);
  const film = useRef<HTMLVideoElement>(null);
  // iPhones allow sound only when play() is called inside the tap itself.
  const tap = () => {
    const v = film.current;
    if (v && !on) {
      if (!v.src) v.src = `/videos/${id}.mp4`;
      v.currentTime = 0;
      v.play().catch(() => {});
    }
    toggle();
  };
  useEffect(() => { if (!on) film.current?.pause(); }, [on]);
  // Leaving the screen stops the sound.
  useEffect(() => {
    if (!on || !box.current) return;
    const o = new IntersectionObserver(([e]) => { if (e.intersectionRatio < 0.3) toggle(); }, {threshold: [0, 0.3, 1]});
    o.observe(box.current);
    return () => o.disconnect();
  }, [on]);
  return (
    <figure>
      <m.button ref={box} type="button" onClick={tap} whileTap={{scale: 0.96}} aria-pressed={on} aria-label={`${label}: ${on ? videos.stop : videos.play}`} className="block w-full rounded-[34px] text-start">
        <Phone>
          <SilentVideo id={id} />
          <video ref={film} loop playsInline preload="none" tabIndex={-1} className={`absolute inset-0 h-full w-full object-cover ${on ? '' : 'invisible'}`} />
          <span className={`absolute bottom-4 left-4 grid h-12 w-12 place-items-center rounded-full bg-night p-3.5 text-yellow transition-opacity ${on ? 'opacity-60' : ''}`}>{on ? <Pause /> : <Play />}</span>
        </Phone>
      </m.button>
      <figcaption className="pt-4 text-center text-[18px] font-semibold">{label}</figcaption>
    </figure>
  );
};

export const Videos = () => {
  const [on, setOn] = useState<VideoId | null>(null);
  useEffect(() => { setListening(on !== null); }, [on]);
  return (
    <section id="videos" className="py-20 md:py-28">
      <div className="wrap"><Title text={videos.title} pill={videos.pill} icon={<Spark />} /></div>
      <div className="no-bar mx-auto mt-6 flex max-w-[1240px] snap-x snap-mandatory gap-4 overflow-x-auto px-[max(20px,calc(50vw-125px))] py-8 md:gap-5 md:px-10 xl:flex-wrap xl:justify-center xl:gap-y-12">
        {videos.items.map((v, i) => (
          <Rise key={v.id} delay={i * 0.07} className="w-[250px] shrink-0 snap-center xl:w-[calc((100%-80px)/5)]">
            <Card {...v} on={on === v.id} toggle={() => setOn((cur) => (cur === v.id ? null : v.id))} />
          </Rise>
        ))}
      </div>
      <p className="wrap text-center text-[15px] text-muted">{videos.note}</p>
    </section>
  );
};
