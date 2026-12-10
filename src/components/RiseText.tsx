'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';

// Words settle in one after another, echoing the hero's line rise. The text is plain and visible in the
// server HTML; the effect only arms itself when the heading starts below the fold, and never with reduced motion.
const DELAYS = [0, 0.05, 0.09, 0.12, 0.14];

export default function RiseText({ text, as: Tag = 'h3', className }: { text: string; as?: 'h2' | 'h3'; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (el && !reduce && el.getBoundingClientRect().top > window.innerHeight * 0.9) setArmed(true);
  }, [reduce]);

  const words = text.split(' ');
  const play = armed && inView;

  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {words.map((word, i) => (
        <React.Fragment key={i}>
          <motion.span
            aria-hidden="true"
            style={{ display: 'inline-block' }}
            initial={false}
            animate={
              !armed || play
                ? { opacity: 1, y: '0em', filter: 'blur(0px)' }
                : { opacity: 0, y: '0.4em', filter: 'blur(4px)' }
            }
            transition={play ? { duration: 0.5, delay: DELAYS[i] ?? 0.14 + (i - 4) * 0.02, ease: [0.16, 1, 0.3, 1] } : { duration: 0 }}
          >
            {word}
          </motion.span>
          {i < words.length - 1 && ' '}
        </React.Fragment>
      ))}
    </Tag>
  );
}
