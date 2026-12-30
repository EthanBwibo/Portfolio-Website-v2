'use client';

import { LazyMotion, domAnimation } from 'framer-motion';

// Loads only the DOM animation features the site uses (no layout/drag), and
// components use the lightweight `m` element instead of the full `motion` one.
export default function MotionProvider({ children }) {
  return (
    <LazyMotion features={domAnimation} strict>
      {children}
    </LazyMotion>
  );
}
