import {m} from 'framer-motion';
import type {ReactNode} from 'react';
import {buyLink} from '../config';
import {buy} from '../content';

const LOOK = {
  dark: 'bg-night text-white',
  yellow: 'bg-yellow text-night',
  white: 'bg-white text-night shadow-soft',
};
type Props = {look?: keyof typeof LOOK; big?: boolean; children?: ReactNode; href?: string; className?: string};

/** Every button on the page. Without `href` it is a buy button. */
export const Button = ({look = 'dark', big, children, href, className = ''}: Props) => (
  <m.a
    href={href ?? buyLink}
    {...(href ? {} : {target: '_blank', rel: 'noopener'})}
    whileHover={{y: -2}} whileTap={{scale: 0.96}} transition={{type: 'spring', stiffness: 420, damping: 16}}
    className={`inline-flex items-center justify-center gap-3 rounded-full font-semibold whitespace-nowrap ${big ? 'min-h-[60px] px-8 text-[19px]' : 'min-h-[46px] px-5 text-[16px]'} ${LOOK[look]} ${className}`}
  >
    {children ?? buy}
    {!href && look === 'dark' ? <span className="h-2 w-2 rounded-full bg-yellow" /> : null}
  </m.a>
);
