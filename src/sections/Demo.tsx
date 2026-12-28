import {useEffect, useState} from 'react';
import {AnimatePresence, m} from 'framer-motion';
import {demo} from '../content';
import {Phone, SilentVideo} from '../components/Phone';
import {Check, Up} from '../components/icons';
import {isStill} from '../components/still';
import {useSeen} from '../components/motion';

const N = demo.prompt.length;
const T = demo.tasks.length;

/** step: 0..N typing, then the button is pressed, then one task after the other, then the video. */
const useScript = (run: boolean) => {
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (!run) return;
    if (isStill()) return setStep(N + T + 3);
    if (step >= N + T + 3) return;
    const wait = step < N ? 48 : step === N ? 450 : step === N + 1 ? 350 : 800;
    const id = setTimeout(() => setStep(step + 1), wait);
    return () => clearTimeout(id);
  }, [run, step]);
  return step;
};

export const Demo = () => {
  const [ref, seen] = useSeen<HTMLDivElement>(0.6);
  const step = useScript(seen);
  const pressed = step === N + 1;
  const sent = step > N + 1;
  const done = Math.max(0, step - N - 2);
  const ready = step >= N + T + 3;
  return (
    <section className="py-20 md:py-28" aria-label={demo.note}>
      <div className="wrap grid items-center justify-items-center gap-10 md:grid-cols-[1.5fr_1fr] md:gap-16">
        <div ref={ref} className="dark-area w-full max-w-[640px] rounded-[28px] bg-[#262624] p-4 text-[#F2F0EA] shadow-soft md:p-6">
          <div dir="ltr" className="flex items-center gap-2 pb-5 text-[15px] font-semibold"><span className="h-3 w-3 rounded-full bg-white/20" /><span className="h-3 w-3 rounded-full bg-white/20" /><span className="h-3 w-3 rounded-full bg-white/20" /><span className="ms-3">{demo.window}</span></div>
          <div className="min-h-[296px]">
            <AnimatePresence>
              {sent ? (
                <m.div initial={{opacity: 0, y: 40}} animate={{opacity: 1, y: 0}} transition={{type: 'spring', stiffness: 220, damping: 20}}>
                  <p className="ms-auto w-fit max-w-[88%] rounded-[20px] bg-white/10 px-4 py-2.5">{demo.prompt}</p>
                  <ul className="mt-5 grid gap-3">
                    {demo.tasks.map((t, i) => (
                      <li key={t} className={`flex items-center gap-3 transition-opacity duration-300 ${i <= done ? 'opacity-100' : 'opacity-45'}`}>
                        <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 ${i < done ? 'border-[#5BBF7A] bg-[#5BBF7A] text-night' : 'border-white/35'}`}>
                          {i < done ? <m.span initial={{scale: 0}} animate={{scale: 1}} transition={{type: 'spring', stiffness: 500, damping: 14}} className="block h-4 w-4"><Check /></m.span> : null}
                        </span>
                        {t}
                      </li>
                    ))}
                  </ul>
                </m.div>
              ) : null}
            </AnimatePresence>
          </div>
          <div className="mt-4 flex min-h-[86px] items-end gap-3 rounded-[22px] bg-[#30302E] p-3 ps-4">
            <p className="min-h-[58px] flex-1 self-start pt-1">{sent ? '' : demo.prompt.slice(0, step)}{!sent && seen ? <span className="caret ms-0.5 inline-block h-[1.1em] w-[2px] translate-y-[.2em] bg-white" /> : null}</p>
            <m.span animate={{scale: pressed ? 0.8 : 1}} transition={{type: 'spring', stiffness: 500, damping: 15}} className="grid h-11 w-11 shrink-0 place-items-center rounded-[14px] bg-[#D97757] p-2.5 text-white"><Up /></m.span>
          </div>
        </div>
        <div className="flex flex-col items-center gap-4">
          <div className="relative w-[min(58vw,250px)]">
            <div className="aspect-[9/16] rounded-[34px] border-2 border-dashed border-purple/25" />
            {ready ? (
              <m.div className="absolute inset-0" initial={{opacity: 0, y: 60, rotate: 5, scale: 0.86}} animate={{opacity: 1, y: 0, rotate: 0, scale: 1}} transition={{type: 'spring', stiffness: 170, damping: 14}}>
                <Phone className="h-full w-full"><SilentVideo id="delivery" /></Phone>
                <m.span initial={{scale: 0}} animate={{scale: 1}} transition={{type: 'spring', stiffness: 420, damping: 13, delay: 0.35}} className="absolute -top-4 -left-4 grid h-14 w-14 place-items-center rounded-full border-4 border-page bg-[#1E9E55] p-3 text-white"><Check /></m.span>
              </m.div>
            ) : null}
          </div>
          <p className="text-[15px] text-muted">{demo.note}</p>
        </div>
      </div>
    </section>
  );
};
