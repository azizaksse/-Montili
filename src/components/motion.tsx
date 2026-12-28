import {useEffect, useRef, useState, type ReactNode} from 'react';
import {m} from 'framer-motion';

const spring = {type: 'spring', stiffness: 170, damping: 17, mass: 0.9} as const;
const once = {once: true, margin: '0px 0px -12% 0px'} as const;

/** Rises 40px, goes a little too far, and settles. */
export const Rise = ({children, delay = 0, className}: {children: ReactNode; delay?: number; className?: string}) => (
  <m.div className={className} initial={{opacity: 0, y: 40}} whileInView={{opacity: 1, y: 0}} viewport={once} transition={{...spring, delay}}>{children}</m.div>
);

/** A headline that arrives word by word. Words stay whole, so Arabic letters stay joined. */
export const Title = ({text, pill, icon, light}: {text: string; pill?: string; icon?: ReactNode; light?: boolean}) => (
  <m.h2 className="h2" initial="off" whileInView="on" viewport={once} transition={{staggerChildren: 0.09}}>
    {text.split(' ').map((w, i) => <Word key={i}>{w}</Word>)}
    {pill ? (
      <Word>
        <span className={`inline-flex items-center gap-[.35em] rounded-full px-[.5em] pt-[.12em] align-middle ${light ? 'bg-white text-night' : 'bg-night text-white'}`}>
          <span className="mb-[.1em] h-[.55em] w-[.55em] text-yellow">{icon}</span>{pill}
        </span>
      </Word>
    ) : null}
  </m.h2>
);
const Word = ({children}: {children: ReactNode}) => (
  <><m.span className="inline-block" variants={{off: {opacity: 0, y: 34}, on: {opacity: 1, y: 0, transition: spring}}}>{children}</m.span>{' '}</>
);

/** Small heavy line, and tight under it the big handwritten word. */
export const Signature = ({small, big, as: Tag = 'h2', size, eager}: {small: string; big: string; as?: 'h1' | 'h2'; size: string; eager?: boolean}) => {
  const [ref, seen] = useSeen<HTMLHeadingElement>();
  return (
    <Tag ref={ref} className="flex flex-col items-center text-center">
      <span className="text-[clamp(21px,3vw,34px)] leading-tight font-semibold">{small}</span>{' '}
      <span className={`sign-big ${size} ${eager || seen ? 'write' : 'opacity-0'}`}>{big}</span>
    </Tag>
  );
};

/** True from the first time the element is on screen. */
export const useSeen = <T extends Element>(threshold = 0.35) => {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); o.disconnect(); } }, {threshold});
    o.observe(ref.current);
    return () => o.disconnect();
  }, [threshold]);
  return [ref, seen] as const;
};
/** True only while the element is on screen. */
export const useOnScreen = <T extends Element>() => {
  const ref = useRef<T>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const o = new IntersectionObserver(([e]) => setOn(e.isIntersecting));
    o.observe(ref.current);
    return () => o.disconnect();
  }, []);
  return [ref, on] as const;
};
