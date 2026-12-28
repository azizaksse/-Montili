import {useState} from 'react';
import {m} from 'framer-motion';
import {faq} from '../content';
import {Rise, Title} from '../components/motion';

export const Faq = () => {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="pb-20 md:pb-28">
      <div className="wrap grid gap-8 md:grid-cols-[1fr_1.9fr] md:gap-14">
        <Title text={faq.title} />
        <div className="grid gap-3">
          {faq.items.map((f, i) => {
            const on = open === i;
            return (
              <Rise key={f.q} delay={i * 0.05}>
                <div className="rounded-[28px] bg-white shadow-soft">
                  <h3>
                    <button type="button" id={`q${i}`} aria-expanded={on} aria-controls={`a${i}`} onClick={() => setOpen(on ? null : i)} className="flex min-h-[68px] w-full items-center justify-between gap-4 rounded-[28px] px-6 py-4 text-start text-[19px] font-semibold">
                      {f.q}
                      <m.span aria-hidden="true" initial={false} animate={{rotate: on ? 45 : 0}} transition={{type: 'spring', stiffness: 300, damping: 16}} className="relative h-5 w-5 shrink-0"><i className="absolute top-2 h-1 w-5 rounded bg-purple" /><i className="absolute left-2 h-5 w-1 rounded bg-purple" /></m.span>
                    </button>
                  </h3>
                  <m.div id={`a${i}`} role="region" aria-labelledby={`q${i}`} initial={false} animate={on ? {height: 'auto', opacity: 1, visibility: 'visible'} : {height: 0, opacity: 0, transitionEnd: {visibility: 'hidden'}}} transition={{type: 'spring', stiffness: 260, damping: 28}} className="overflow-hidden">
                    <p className="px-6 pb-6 text-muted">{f.a}</p>
                  </m.div>
                </div>
              </Rise>
            );
          })}
        </div>
      </div>
    </section>
  );
};
