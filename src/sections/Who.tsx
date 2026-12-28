import {who} from '../content';
import {Rise, Title} from '../components/motion';
import {Bag, Cake, Film, Tool, Van} from '../components/icons';

const icons = [<Bag />, <Cake />, <Van />, <Tool />, <Film />];
export const Who = () => (
  <section className="bg-white py-20 md:py-28">
    <div className="wrap">
      <Title text={who.title} />
      <ul className="mt-8 flex flex-wrap gap-3 md:gap-4">
        {who.items.map((t, i) => (
          <li key={t}><Rise delay={i * 0.08}><span className="flex items-center gap-3.5 rounded-full bg-night px-6 pt-3 pb-2.5 font-head text-[clamp(21px,3.4vw,36px)] leading-snug text-white md:px-8"><span className="mb-1 h-[.85em] w-[.85em] shrink-0 text-yellow">{icons[i]}</span>{t}</span></Rise></li>
        ))}
      </ul>
    </div>
  </section>
);
