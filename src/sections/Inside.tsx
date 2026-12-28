import {useState, type CSSProperties, type ReactNode} from 'react';
import {m} from 'framer-motion';
import {inside as c} from '../content';
import {PRICE} from '../config';
import {Rise, Title, useOnScreen} from '../components/motion';
import {Spark} from '../components/icons';

const Card = ({title, text, art, wide, delay}: {title: string; text?: string; art: ReactNode; wide?: 'always' | 'desktop'; delay: number}) => {
  const [ref, on] = useOnScreen<HTMLDivElement>();
  return (
    <Rise delay={delay} className={wide === 'always' ? 'sm:col-span-2' : wide ? 'lg:col-span-2' : ''}>
      <div ref={ref} className={`flex h-full flex-col rounded-card bg-white p-6 shadow-soft ${on ? '' : 'rest'}`}>
        <div className="relative h-[170px]">{art}</div>
        <h3 className="mt-5 font-head text-[28px] leading-tight">{title}</h3>
        {text ? <p className="text-muted">{text}</p> : null}
      </div>
    </Rise>
  );
};
const bar = (w: string, cls = 'bg-page') => <span className={`block h-3 rounded-full ${cls}`} style={{width: w}} />;

const Scenes = () => {
  const box = 'scene absolute inset-0 overflow-hidden rounded-[22px] bg-page';
  const at = (i: number): CSSProperties => ({animationDelay: `${i * 2.25 - 9}s`});
  return (
    <div className="h-full" aria-hidden="true">
      <div className={box} style={at(0)}>
        <svg viewBox="0 0 400 170" preserveAspectRatio="xMidYMid slice" className="h-full w-full"><path d="M0 50H400M0 120H400M105 0V170M210 0V170M320 0V170" stroke="#fff" strokeWidth="12" /><path className="route" pathLength="1" d="M105 138V86Q105 50 141 50H174Q210 50 210 84T246 120H290" fill="none" stroke="#7A2CF6" strokeWidth="9" strokeLinecap="round" /><circle cx="105" cy="138" r="11" fill="#160C2E" /><circle cx="294" cy="120" r="13" fill="#FFCE30" stroke="#160C2E" strokeWidth="6" /></svg>
      </div>
      <div className={`${box} flex flex-col justify-center gap-3 px-[12%]`} style={at(1)}>
        <span className="w-fit rounded-2xl bg-white p-4">{bar('110px')}</span><span className="ms-auto w-fit rounded-2xl bg-purple p-4">{bar('140px', 'bg-white/50')}</span>
      </div>
      <div className={`${box} grid place-items-center`} style={at(2)}><span className="-rotate-3 rounded-[20px] bg-yellow px-7 py-3 font-num text-[34px]">{PRICE}</span></div>
      <div className={`${box} flex`} style={at(3)}><span className="grid flex-1 place-items-center bg-[#DAD5E6]"><i className="h-16 w-16 rounded-2xl bg-white/60" /></span><span className="grid flex-1 place-items-center bg-purple"><i className="h-20 w-20 rotate-6 rounded-2xl bg-yellow" /></span></div>
    </div>
  );
};

const Cube = ({size, colours, style}: {size: number; colours: [string, string, string]; style?: CSSProperties}) => {
  const z = `translateZ(${size / 2}px)`;
  const faces = [[z, 0], [`rotateY(90deg) ${z}`, 1], [`rotateY(180deg) ${z}`, 0], [`rotateY(-90deg) ${z}`, 1], [`rotateX(90deg) ${z}`, 2]] as const;
  return <div className="cube relative" style={{width: size, height: size, ...style}}>{faces.map(([t, k]) => <i key={t} style={{transform: t, background: colours[k]}} />)}</div>;
};
const Things = () => (
  <div className="flex h-full items-center justify-center gap-9 [perspective:900px]" aria-hidden="true">
    <Cube size={38} colours={['#FFCE30', '#E8B40F', '#FFE07A']} style={{animationDelay: '-3s'}} />
    <Cube size={82} colours={['#7A2CF6', '#5414CE', '#A66BFF']} />
    <Cube size={30} colours={['#2A1A52', '#160C2E', '#4A3782']} style={{animationDelay: '-6s'}} />
  </div>
);

const HUES = ['#7A2CF6', '#C2500F', '#0B7A5C', '#C2185B', '#1F5FD0'];
const Colours = ({hue, pick}: {hue: string; pick: (h: string) => void}) => (
  <div className="flex h-full flex-col justify-between rounded-[22px] p-4 transition-colors duration-500" style={{background: hue}}>
    <div className="flex items-center gap-3" aria-hidden="true"><i className="h-16 w-14 rounded-xl bg-white/90" /><span className="grid flex-1 gap-2">{bar('80%', 'bg-white/90')}{bar('52%', 'bg-white/50')}</span></div>
    <div role="group" aria-label={c.colours.title} className="flex justify-between rounded-full bg-white p-1">
      {HUES.map((h, i) => <m.button key={h} type="button" whileTap={{scale: 0.85}} aria-label={c.colours.names[i]} aria-pressed={h === hue} onClick={() => pick(h)} className="grid h-11 w-11 place-items-center rounded-full"><i className="block rounded-full transition-all duration-300" style={{background: h, width: h === hue ? 34 : 24, height: h === hue ? 34 : 24}} /></m.button>)}
    </div>
  </div>
);

const Talk = () => (
  <div className="flex h-full items-center justify-center gap-6" aria-hidden="true">
    <svg viewBox="0 0 120 120" className="h-[150px]"><circle cx="60" cy="60" r="56" fill="#7A2CF6" /><g fill="#fff"><ellipse className="blink" cx="41" cy="48" rx="7" ry="10" /><ellipse className="blink" cx="79" cy="48" rx="7" ry="10" /></g><ellipse className="mouth" cx="60" cy="82" rx="17" ry="13" fill="#160C2E" /></svg>
    <div className="flex h-16 items-center gap-1">{[0.5, 0.9, 0.65, 1, 0.45].map((h, i) => <i key={i} className="mouth ms-1 block w-2 rounded-full bg-yellow" style={{height: `${h * 100}%`, animationDelay: `${-i * 0.23}s`}} />)}</div>
  </div>
);

const Styles = () => {
  const looks = ['bg-white border-2 border-page', 'bg-night', 'bg-[#F3E9DA]'];
  return (
    <div className="grid h-full place-items-center" aria-hidden="true">
      <div className="relative h-[156px] w-[100px]">
        {looks.map((l, i) => <div key={l} className={`style3 absolute inset-0 grid content-center justify-items-center gap-3 rounded-[20px] shadow-soft ${l}`} style={{animationDelay: `${i * -2.5}s`}}><i className={`h-11 w-11 rounded-full ${['bg-purple', 'bg-yellow', 'bg-[#C2500F]'][i]}`} />{bar('58px', i === 1 ? 'bg-white/70' : 'bg-night/20')}{bar('36px', i === 1 ? 'bg-white/35' : 'bg-night/10')}</div>)}
      </div>
    </div>
  );
};

const Review = () => {
  const hs = [0.5, 0.8, 0.6, 1, 0.55, 0.75, 0.9, 0.6, 0.85, 0.5, 0.95, 0.65];
  return (
    <div className="relative flex h-full items-center gap-[2.2%]" dir="ltr" aria-hidden="true">
      {hs.map((h, i) => <i key={i} className={`h-[110px] flex-1 rounded-full bg-purple ${i > 3 && i < 8 ? 'flat' : ''}`} style={{'--h': h, transform: `scaleY(${h})`} as CSSProperties} />)}
      <i className="scan absolute top-3 bottom-3 w-1 rounded-full bg-night" />
    </div>
  );
};

const Scripts = () => (
  <div className="flex h-full items-center gap-5 rounded-[22px] bg-page px-6" aria-hidden="true">
    <span className="h-16 w-16 shrink-0 text-purple"><Spark /></span>
    <span className="grid flex-1 gap-1">{['92%', '70%', '84%', '46%'].map((w, i) => <span key={w} className={`line mt-3 block h-3 rounded-full ${i ? 'bg-night/15' : 'bg-night'}`} style={{width: w, animationDelay: `${i * 0.25}s`}} />)}</span>
  </div>
);

const Sounds = () => (
  <div className="relative grid h-full place-items-center overflow-hidden" aria-hidden="true">
    {[0, 0.8, 1.6].map((d) => <i key={d} className="ring absolute h-24 w-24 rounded-full border-4 border-purple opacity-0" style={{animationDelay: `${d}s`}} />)}
    <span className="relative grid h-20 w-20 place-items-center rounded-full bg-night text-yellow"><svg viewBox="0 0 24 24" width="38" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 9.500v5h3.500L12 19V5L7.500 9.500z" fill="currentColor" /><path d="M16 9a4.500 4.500 0 010 6M18.500 6.500a8 8 0 010 11" /></svg></span>
  </div>
);

export const Inside = () => {
  const [hue, setHue] = useState(HUES[0]);
  return (
    <section id="inside" className="py-20 md:py-28">
      <div className="wrap">
        <Title text={c.title} pill={c.pill} icon={<Spark />} />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <Card wide="always" delay={0} {...c.scenes} art={<Scenes />} />
          <Card delay={0.07} {...c.things} art={<Things />} />
          <Card delay={0.14} title={c.colours.title} art={<Colours hue={hue} pick={setHue} />} />
          <Card delay={0} {...c.talk} art={<Talk />} />
          <Card delay={0.07} {...c.styles} art={<Styles />} />
          <Card wide="always" delay={0.14} {...c.review} art={<Review />} />
          <Card wide="desktop" delay={0} {...c.scripts} art={<Scripts />} />
          <Card wide="desktop" delay={0.07} {...c.sounds} art={<Sounds />} />
        </div>
      </div>
    </section>
  );
};
