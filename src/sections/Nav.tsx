import {nav} from '../content';
import {Button} from '../components/Buy';

export const Nav = () => (
  <header className="sticky top-0 z-40 bg-page">
    <div className="wrap flex h-[72px] items-center gap-6">
      <a href="#top" className="block shrink-0 rounded-xl">
        <img src="/logo/logo.png" alt="Montili" width={148} height={52} />
      </a>
      <nav aria-label={nav.label} className="mx-auto hidden gap-7 md:flex">
        {nav.links.map((l) => <a key={l.href} href={l.href} className="rounded-lg py-2 font-medium transition-colors hover:text-purple">{l.text}</a>)}
      </nav>
      <Button className="ms-auto md:ms-0" />
    </div>
  </header>
);
