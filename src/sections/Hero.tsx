import {hero, buy, type VideoId} from '../content';
import strips from '../strips.json';
import {PRICE} from '../config';
import {Button} from '../components/Buy';
import {Phone, SilentVideo} from '../components/Phone';
import {Signature} from '../components/motion';

/* Half of a row must be wider than the screen, or a gap shows: 10 tiles on phones, 20 on computers. */
const Row = ({order, back}: {order: VideoId[]; back?: boolean}) => (
  <div aria-hidden="true" className="py-4">
    {/* the list is there twice, so the loop has no seam */}
    <div className={`drift flex w-max ${back ? 'back' : ''}`}>
      {[0, 1].map((half) => (
        <div key={half} className="flex">
          {Array.from({length: 20}, (_, i) => order[i % order.length]).map((id, i) => (
            <Phone key={i} round="rounded-[22px]" className={`me-4 w-[clamp(104px,16svh,158px)] shrink-0 md:me-6 ${i > 9 ? 'hidden lg:block' : ''} ${i % 2 ? 'translate-y-2' : '-translate-y-2'}`}><SilentVideo id={id} eager={i < 5} /></Phone>
          ))}
        </div>
      ))}
    </div>
  </div>
);

export const Hero = () => (
  <section id="top" className="flex min-h-[calc(100svh-72px)] flex-col justify-center overflow-hidden pb-14">
    <Row order={strips[0]} />
    <div className="wrap flex flex-col items-center py-5 text-center">
      <Signature as="h1" eager small={hero.small} big={hero.big} size="text-[clamp(70px,13vw,148px)] text-purple" />
      <p className="mt-1 max-w-[560px] text-[17px] text-muted md:text-[19px]">{hero.text}</p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Button big>{buy}<span className="font-num text-yellow">{PRICE}</span></Button>
        <Button big look="white" href="#videos">{hero.second}</Button>
      </div>
    </div>
    <Row order={strips[1]} back />
  </section>
);
