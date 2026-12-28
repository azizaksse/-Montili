import {final} from '../content';
import {Button} from '../components/Buy';
import {Signature} from '../components/motion';

export const Final = () => (
  <section id="final" className="wrap pb-20 md:pb-28">
    <div className="grad dark-area flex flex-col items-center gap-8 overflow-hidden rounded-[36px] px-4 py-20 text-white md:py-28">
      <Signature small={final.small} big={final.big} size="text-[clamp(54px,11vw,136px)]" />
      <Button big look="yellow" />
    </div>
  </section>
);
