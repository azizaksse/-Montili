import {footer, nav, price} from '../content';
import {INSTAGRAM, buyLink, hasInstagram, hasWhatsapp} from '../config';
import {Button} from '../components/Buy';

const link = 'inline-flex min-h-[44px] items-center rounded-lg transition-colors hover:text-yellow';

export const Footer = () => (
  <footer id="footer" className="dark-area bg-night pt-16 pb-10 text-white md:pt-20">
    <div className="wrap">
      <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-[1.6fr_1fr_1fr] md:gap-10">
        <div className="col-span-2 grid content-start justify-items-start gap-6 md:col-span-1">
          <img src="/logo/montili_logo_dark.png" alt="Montili مونتيلي" width={210} height={85} loading="lazy" />
          <p className="max-w-[340px] text-white/75">{footer.text}</p>
          <Button look="yellow" />
        </div>
        <nav aria-label={footer.pages}>
          <h2 className="font-head text-[24px]">{footer.pages}</h2>
          <ul className="mt-2 text-white/85">
            {nav.links.map((l) => <li key={l.href}><a href={l.href} className={link}>{l.text}</a></li>)}
            <li><a href="#price" className={link}>{footer.price}</a></li>
            <li><a href="#code" className={link}>{footer.code}</a></li>
          </ul>
        </nav>
        <div>
          <h2 className="font-head text-[24px]">{footer.contact}</h2>
          <ul className="mt-2 text-white/85">
            {hasWhatsapp ? <li><a href={buyLink} target="_blank" rel="noopener" className={link}>WhatsApp</a></li> : null}
            {hasInstagram ? <li><a href={INSTAGRAM} target="_blank" rel="noopener" className={link}>Instagram</a></li> : null}
            <li className="flex min-h-[44px] items-center"><span dir="ltr">{price.pay}</span></li>
          </ul>
        </div>
      </div>
      <div className="mt-14 flex flex-col gap-2 border-t border-white/15 pt-6 text-[15px] text-white/75 md:flex-row md:justify-between">
        <p>{footer.independent}</p>
        <p dir="ltr" className="text-end">{footer.by}</p>
      </div>
    </div>
  </footer>
);
