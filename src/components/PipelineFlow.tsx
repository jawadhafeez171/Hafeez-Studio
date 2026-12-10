'use client';

import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useAnimate, useInView, useReducedMotion } from 'motion/react';

interface PipelineFlowProps {
  source: string;
  step: string;
  outputs: string[];
}

const EASE = [0.16, 1, 0.3, 1] as const;
const TRAVEL = [0.77, 0, 0.175, 1] as const;
const REVEAL = [0.23, 1, 0.32, 1] as const;
// Enough cycles to show every field once; the last lands back on the first, then the diagram rests.
const CYCLES = 4;

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

// One pipeline as a hairline track: a raw item (hollow dot) travels to the AI step, which ripples once,
// and a structured result (filled dot) carries on to the output, where the extracted field types itself in.
// It plays a few cycles while on screen, then rests; with reduced motion it stays a still diagram.
export default function PipelineFlow({ source, step, outputs }: PipelineFlowProps) {
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const inView = useInView(scope, { amount: 0.4 });
  const reduce = useReducedMotion();
  const [field, setField] = useState(0);
  const [running, setRunning] = useState(false);
  const cycles = useRef(0);

  useEffect(() => {
    if (!inView || reduce || cycles.current >= CYCLES) return;
    let cancelled = false;
    setRunning(true);
    (async () => {
      await wait(300);
      while (!cancelled && cycles.current < CYCLES) {
        await animate('.pipe-in', { x: ['0%', '50%'], opacity: [0, 1, 1, 0] }, { duration: 1.4, ease: TRAVEL });
        if (cancelled) break;
        animate('.pipe-ripple', { scale: [1, 2.4], opacity: [0.55, 0] }, { duration: 0.8, ease: EASE });
        animate('.pipe-ai', { scale: [1, 1.06, 1] }, { duration: 0.5, ease: EASE });
        await wait(260);
        if (cancelled) break;
        await animate('.pipe-out', { x: ['50%', '100%'], opacity: [0, 1, 1, 0] }, { duration: 1.2, ease: TRAVEL });
        if (cancelled) break;
        setField((f) => (f + 1) % outputs.length);
        cycles.current += 1;
        if (cycles.current < CYCLES) await wait(1400);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [inView, reduce, animate, outputs.length]);

  const still = reduce || !running;

  return (
    <div ref={scope} className="pipe" aria-hidden="true">
      <div className="pipe-track">
        <span className="pipe-node pipe-node--source" />
        <span className="pipe-node-wrap">
          <span className="pipe-ripple" />
          <span className="pipe-node pipe-node--ai pipe-ai" />
        </span>
        <span className="pipe-node pipe-node--output" />
        <span className="pipe-runner pipe-in">
          <span className="pipe-dot pipe-dot--raw" />
        </span>
        <span className="pipe-runner pipe-out">
          <span className="pipe-dot pipe-dot--done" />
        </span>
      </div>

      <div className="pipe-labels">
        <span>{source}</span>
        <span>{step}</span>
        <span className="pipe-output">
          {/* Every field sits in one grid cell, hidden, so the column always sizes to the longest and nothing jumps */}
          {outputs.map((o) => (
            <span key={o} className="pipe-output-spacer">
              {o}
            </span>
          ))}
          {still ? (
            <span className="pipe-typed">{outputs[0]}</span>
          ) : (
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={field}
                className="pipe-typed"
                initial={{ clipPath: 'inset(0 100% 0 0)' }}
                animate={{ clipPath: 'inset(0 0% 0 0)', transition: { duration: 0.2, ease: REVEAL } }}
                exit={{ opacity: 0, y: -4, filter: 'blur(2px)', transition: { duration: 0.18 } }}
              >
                {outputs[field]}
              </motion.span>
            </AnimatePresence>
          )}
        </span>
      </div>
    </div>
  );
}
