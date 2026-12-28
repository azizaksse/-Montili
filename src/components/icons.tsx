import type {ReactNode} from 'react';
const S = ({children}: {children: ReactNode}) => (
  <svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
);
export const Play = () => <S><path d="M7 4.500l12 7.500-12 7.500z" fill="currentColor" /></S>;
export const Pause = () => <S><path d="M8 5v14M16 5v14" strokeWidth="4" /></S>;
export const Check = () => <S><path d="M4.500 12.500l5 5L20 7" strokeWidth="3" /></S>;
export const Spark = () => <S><path d="M12 3l2.300 6.700L21 12l-6.700 2.300L12 21l-2.300-6.700L3 12l6.700-2.300z" fill="currentColor" /></S>;
export const Box = () => <S><path d="M12 3l8 4.500v9L12 21l-8-4.500v-9zM4 7.500l8 4.500 8-4.500M12 12v9" /></S>;
export const Up = () => <S><path d="M12 19V5M6 11l6-6 6 6" /></S>;
export const Bag = () => <S><path d="M5 8h14l1 12H4zM8.500 8V7a3.500 3.500 0 017 0v1" /></S>;
export const Cake = () => <S><path d="M4 20h16v-7a3 3 0 00-3-3H7a3 3 0 00-3 3zM4 15c2.700 2 5.300 2 8 0s5.300-2 8 0M12 10V6" /></S>;
export const Van = () => <S><path d="M3 6h11v11H3zM14 10h4l3 3.500V17h-7" /><circle cx="7.500" cy="18" r="2" /><circle cx="17" cy="18" r="2" /></S>;
export const Tool = () => <S><path d="M14.500 6.500a4 4 0 005 5L11 20a2.100 2.100 0 01-3-3z" /></S>;
export const Film = () => <S><rect x="3" y="5" width="18" height="14" rx="3" /><path d="M10 9l5 3-5 3z" fill="currentColor" /></S>;
export const Question = () => <S><path d="M8.500 9a3.500 3.500 0 117 0c0 2.500-3.500 2.700-3.500 5.500M12 19v.1" strokeWidth="3" /></S>;
