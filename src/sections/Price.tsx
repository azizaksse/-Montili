import {price} from '../content';
import {PRICE, REFUND_DAYS} from '../config';
import {Button} from '../components/Buy';
import {Rise} from '../components/motion';
import {Check} from '../components/icons';

export const Price = () => (
  <section id="price" className="py-20 md:py-28">
    <div className="wrap">
      <Rise>
        <div className="grid items-center gap-10 rounded-[36px] bg-white p-7 shadow-soft md:grid-cols-2 md:gap-16 md:p-14">
          <div className="text-center md:text-start">
            <h2 className="font-head text-[clamp(30px,4vw,44px)] leading-tight">{price.title}</h2>
            <p className="mt-2 font-num text-[clamp(62px,9vw,104px)] leading-[1.15] whitespace-nowrap text-purple">{PRICE}</p>
            <p dir="ltr" className="mt-3 font-semibold text-muted md:text-end">{price.pay}</p>
          </div>
          <div>
            <ul className="grid gap-4 text-[19px] font-medium">
              {price.list.map((t) => <li key={t} className="flex items-center gap-4"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-night p-2 text-yellow"><Check /></span>{t}</li>)}
            </ul>
            <Button big className="mt-8 w-full" />
            {REFUND_DAYS > 0 ? <p className="mt-4 text-center text-muted">{price.refund(REFUND_DAYS)}</p> : null}
          </div>
        </div>
      </Rise>
    </div>
  </section>
);
