import type {ReactNode} from 'react';
import {how, demo} from '../content';
import {Rise, Title} from '../components/motion';
import {Bag, Box, Check, Up} from '../components/icons';
import {Phone, SilentVideo} from '../components/Phone';

const pictures: ReactNode[] = [
  <div className="relative h-full w-full">
    <div className="absolute inset-x-[14%] bottom-0 h-[62%] rounded-t-[22px] bg-[#262624]" />
    <div className="bob absolute top-3 left-1/2 -ml-12 grid h-24 w-24 place-items-center rounded-[28px] bg-white shadow-phone"><img src="/logo/montili_icon.png" alt="" width={64} height={64} loading="lazy" /></div>
  </div>,
  <div className="grid h-full place-items-center">
    <div className="flex w-[88%] items-center gap-3 rounded-[22px] bg-white p-3 ps-4 shadow-soft"><span className="flex-1 text-[15px] leading-snug">{demo.prompt}</span><span className="grid h-10 w-10 shrink-0 place-items-center rounded-[13px] bg-[#D97757] p-2.5 text-white"><Up /></span></div>
  </div>,
  <div className="relative flex h-full justify-center overflow-hidden">
    <Phone round="rounded-[24px]" className="mt-3 h-[250px]"><SilentVideo id="perfume" /></Phone>
    <span className="bob absolute top-9 left-[16%] grid h-12 w-12 place-items-center rounded-full bg-night p-3 text-yellow"><Check /></span>
    <span className="bob absolute right-[15%] bottom-7 grid h-12 w-12 place-items-center rounded-full bg-night p-3 text-yellow [animation-delay:-1.2s]"><Bag /></span>
  </div>,
];

export const How = () => (
  <section id="how" className="bg-white py-20 md:py-28">
    <div className="wrap">
      <Title text={how.title} pill={how.pill} icon={<Box />} />
      <ol className="mt-12 grid gap-12 md:grid-cols-3 md:gap-8">
        {how.steps.map((s, i) => (
          <li key={s}>
            <Rise delay={i * 0.12}>
              <div className="h-[210px] overflow-hidden rounded-card bg-page">{pictures[i]}</div>
              <p className="mt-5 flex items-center gap-3 font-head text-[27px] leading-tight"><span className="font-num text-[40px] text-purple">{i + 1}</span>{s}</p>
            </Rise>
          </li>
        ))}
      </ol>
    </div>
  </section>
);
