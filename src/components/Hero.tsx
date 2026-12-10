import React from 'react';
import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import ContactButton from './ContactButton';
import HeroProof from './HeroProof';

const WHATSAPP_URL =
  'https://wa.me/919886658462?text=' + encodeURIComponent("Hi Hafeez Studio, I'd like to discuss a project");

// The headline types itself in. Every visible letter is in the server HTML from the start and only turns visible at
// its own delay, so nothing reflows and it plays before JavaScript loads. Gaps vary a little (fixed pattern, so server
// and client agree) and full stops hold a beat, so it reads as typed rather than metronomic.
// Line two first reads "AI that answers them.", holds, backspaces to "AI that " and settles on "books them in.".
// The deleted ending is drawn by CSS (attr(data-ch)), so the heading's real text is only the final headline.
const LINE_ONE = 'Websites that bring in enquiries.';
const PREFIX = 'AI that';
const FIRST_ENDING = 'answers them.';
const FINAL_ENDING = 'books them in.';
const START = 120;
const STEP = 19;
const SPACE_EXTRA = 10;
const JITTER = [0, 9, -5, 14, -3, 6, -8, 11, 2, -6, 17, -2];
const FULL_STOP_HOLD = 170;
const READ_HOLD = 1200; // two 600ms cursor blinks on "answers them."
const DELETE_STEP = 18;
const RETYPE_PAUSE = 150;

type Glyph = {
  ch: string;
  d: number; // appears (and takes the caret) at
  w: [number, number][]; // caret windows [start, duration]
  x?: number; // deleted at (first ending only)
  hold?: boolean;
  last?: boolean;
};

function schedule() {
  let t = START;
  const log: [number, Glyph][] = []; // caret holder over time
  const type = (text: string, seed: number, spacesHoldCaret = false) =>
    Array.from(text).map((ch, i) => {
      const g: Glyph = { ch, d: t, w: [] };
      if (ch !== ' ' || spacesHoldCaret) log.push([t, g]);
      t += STEP + JITTER[(i + seed) % JITTER.length] + (ch === ' ' ? SPACE_EXTRA : 0);
      if (ch === '.') t += FULL_STOP_HOLD;
      return g;
    });

  const one = type(LINE_ONE, 0);
  const prefix = type(PREFIX, 5);
  t += STEP + SPACE_EXTRA;
  const ghost = type(FIRST_ENDING, 3, true);

  const dot = ghost[ghost.length - 1];
  dot.hold = true;
  t = dot.d + READ_HOLD;
  const mark: Glyph = { ch: '', d: 0, w: [] };
  for (let k = ghost.length - 1; k >= 0; k--) {
    ghost[k].x = t;
    log.push([t, k > 0 ? ghost[k - 1] : mark]);
    t += DELETE_STEP;
  }
  mark.d = t - DELETE_STEP;
  t += RETYPE_PAUSE;
  const final = type(FINAL_ENDING, 9);
  final[final.length - 1].last = true;

  log.forEach(([s, g], i) => {
    const next = log[i + 1];
    if (next) g.w.push([s, next[0] - s]);
  });
  return { one, prefix, ghost, mark, final };
}

const { one: ONE, prefix: PRE, ghost: GHOST, mark: MARK, final: FINAL } = schedule();

function vars(g: Glyph) {
  const [w1, w2] = g.w;
  return {
    '--d': `${g.d}ms`,
    '--g': `${w1?.[1] ?? 0}ms`,
    ...(w2 && { '--d2': `${w2[0]}ms`, '--g2': `${w2[1]}ms` }),
    ...(g.x !== undefined && { '--l': `${g.x - g.d}ms` }),
  } as React.CSSProperties;
}

// Each word is kept whole (nowrap) so a line never breaks mid-word while it types.
function Typed({ chars }: { chars: Glyph[] }) {
  const words: Glyph[][] = [[]];
  chars.forEach((c) => (c.ch === ' ' ? words.push([]) : words[words.length - 1].push(c)));
  return words.map((word, w) => (
    <React.Fragment key={w}>
      <span className="hero-typed-word">
        {word.map((c, i) => (
          <span key={i} className={`hero-caret hero-char${c.last ? ' hero-caret--last' : ''}`} style={vars(c)}>
            {c.ch}
          </span>
        ))}
      </span>
      {w < words.length - 1 && ' '}
    </React.Fragment>
  ));
}

const facts = ['Websites from ₹12,999', 'Live in 48 hours*', 'No monthly platform fees', 'You own the code'];

export default function Hero() {
  return (
    <section className="hero">
      <div className="container-custom hero-grid">
        <div className="hero-copy">
          <h1 className="display hero-title" aria-label={`${LINE_ONE} ${PREFIX} ${FINAL_ENDING}`}>
            <span className="line" aria-hidden="true">
              <Typed chars={ONE} />
            </span>{' '}
            <em className="line" aria-hidden="true">
              <Typed chars={PRE} />{' '}
              {/* Both endings share one grid cell, sized to the longer, so the lines below never move */}
              <span className="hero-swap">
                <span className="hero-swap-layer hero-swap-layer--ghost">
                  {GHOST.map((g, i) => (
                    <span
                      key={i}
                      className={`hero-caret hero-ghost${g.hold ? ' hero-caret--hold' : ''}`}
                      data-ch={g.ch}
                      style={vars(g)}
                    />
                  ))}
                </span>
                <span className="hero-swap-layer">
                  <span className="hero-caret hero-mark" style={vars(MARK)} />
                  <Typed chars={FINAL} />
                </span>
              </span>
            </em>
          </h1>

          <div className="hero-rest">
          <p className="hero-lede">
            Custom-coded sites for clinics, academies and service businesses, with an assistant that replies on WhatsApp and
            books appointments for you.
          </p>

          <div className="hero-actions">
            <ContactButton>
              <span>Book a discovery call</span>
              <ArrowRight size={18} aria-hidden="true" />
            </ContactButton>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="whatsapp-link">
              <MessageCircle size={18} aria-hidden="true" />
              <span>Or WhatsApp us</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>

          <ul className="hero-facts">
            {facts.map((fact) => (
              <li key={fact}>
                <Check size={16} aria-hidden="true" />
                {fact}
              </li>
            ))}
          </ul>
          <p className="footnote">
            *Starter sites, 48 hours after we receive your content. Larger builds: 10 days to 3 weeks.
          </p>
          </div>
        </div>

        {/* Proof in the first screen on wide displays: two live client sites */}
        <HeroProof />
      </div>
    </section>
  );
}
