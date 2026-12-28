import {nav} from '../content';
import {Button} from '../components/Buy';

export const Nav = () => (
  <header className="sticky top-0 z-40 bg-page">
    <div className="wrap flex h-[72px] items-center gap-6">
      <a href="#top" className="flex items-center gap-2.5 rounded-xl" aria-label="Montili">
        <img src="/logo/montili_icon.png" alt="" width={42} height={42} />
        <span className="font-num text-[21px]" dir="ltr">Montili</span>
      </a>
      <nav aria-label={nav.label} className="mx-auto hidden gap-7 md:flex">
        {nav.links.map((l) => <a key={l.href} href={l.href} className="rounded-lg py-2 font-medium transition-colors hover:text-purple">{l.text}</a>)}
      </nav>
      <Button className="ms-auto md:ms-0" />
    </div>
  </header>
);
