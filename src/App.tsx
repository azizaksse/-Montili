import {useEffect, useState} from 'react';
import {LazyMotion, MotionConfig, domAnimation} from 'framer-motion';
import {isStill} from './components/still';
import {Nav} from './sections/Nav';
import {Hero} from './sections/Hero';
import {Demo} from './sections/Demo';
import {Videos} from './sections/Videos';
import {How} from './sections/How';
import {Inside} from './sections/Inside';
import {Who} from './sections/Who';
import {Price} from './sections/Price';
import {Code} from './sections/Code';
import {Faq} from './sections/Faq';
import {Final} from './sections/Final';
import {Footer} from './sections/Footer';
import {BuyBar} from './sections/BuyBar';

export const App = () => {
  const [still, setStill] = useState(false);
  useEffect(() => setStill(isStill()), []);
  return (
  <LazyMotion features={domAnimation} strict>
    <MotionConfig reducedMotion={still ? 'always' : 'never'}>
      <Nav />
      <main>
        <Hero /><Demo /><Videos /><How /><Inside /><Who /><Price /><Code /><Faq /><Final />
      </main>
      <Footer />
      <BuyBar />
    </MotionConfig>
  </LazyMotion>
  );
};
