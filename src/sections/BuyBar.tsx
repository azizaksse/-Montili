import {useEffect, useState} from 'react';
import {m} from 'framer-motion';
import {PRICE} from '../config';
import {Button} from '../components/Buy';

/** Phones only: appears after the hero, steps aside where the page has its own buy button. */
export const BuyBar = () => {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const seen: Record<string, boolean> = {top: true};
    const o = new IntersectionObserver((es) => {
      for (const e of es) seen[e.target.id] = e.isIntersecting;
      setShow(!seen.top && !seen.price && !seen.final && !seen.footer);
    });
    for (const id of ['top', 'price', 'final', 'footer']) { const el = document.getElementById(id); if (el) o.observe(el); }
    return () => o.disconnect();
  }, []);
  return (
    <m.div initial={false} animate={show ? {y: 0, visibility: 'visible'} : {y: 120, transitionEnd: {visibility: 'hidden'}}} transition={{type: 'spring', stiffness: 260, damping: 24}} className="invisible fixed inset-x-0 bottom-0 z-40 rounded-t-[28px] bg-white px-5 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] shadow-[0_-16px_40px_-16px_rgb(84_20_206/0.25)] md:hidden">
      <div className="flex items-center justify-between gap-4"><span className="font-num text-[24px]">{PRICE}</span><Button className="min-h-[52px] flex-1" /></div>
    </m.div>
  );
};
