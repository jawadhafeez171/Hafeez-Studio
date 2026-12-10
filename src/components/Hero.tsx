import React from 'react';
import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import ContactButton from './ContactButton';
import HeroProof from './HeroProof';

const WHATSAPP_URL =
  'https://wa.me/919886658462?text=' + encodeURIComponent("Hi Hafeez Studio, I'd like to discuss a project");

// The headline types itself in. Every letter is in the server HTML from the start and only turns visible at its
// own delay, so nothing reflows and it plays before JavaScript loads. Gaps vary a little (fixed pattern, so server
// and client agree) and the full stop holds a beat, so it reads as typed rather than metronomic.
const LINE_ONE = 'Websites that bring in enquiries.';
const LINE_TWO = 'AI that answers them.';
const START = 120;
const STEP = 19;
const JITTER = [0, 9, -5, 14, -3, 6, -8, 11, 2, -6, 17, -2];
const FULL_STOP_HOLD = 170;

type Char = { ch: string; delay: number; gap: number; last: boolean };

function schedule(): [Char[], Char[]] {
  let t = START;
  const lines = [LINE_ONE, LINE_TWO].map((line, l) =>
    Array.from(line).map((ch, i): Char => {
      const delay = t;
      t += STEP + JITTER[(i + l * 5) % JITTER.length] + (ch === ' ' ? 10 : 0);
      if (ch === '.') t += FULL_STOP_HOLD;
      return { ch, delay, gap: 0, last: false };
    }),
  );
  // Spaces render as plain text with no caret, so each letter's caret holds until the next visible letter
  const all = lines.flat().filter((c) => c.ch !== ' ');
  all.forEach((c, i) => (c.gap = (all[i + 1]?.delay ?? c.delay) - c.delay));
  all[all.length - 1].last = true;
  return [lines[0], lines[1]];
}

const [ONE, TWO] = schedule();

// Each word is kept whole (nowrap) so a line never breaks mid-word while it types.
function Typed({ chars }: { chars: Char[] }) {
  const words: Char[][] = [[]];
  chars.forEach((c) => (c.ch === ' ' ? words.push([]) : words[words.length - 1].push(c)));
  return words.map((word, w) => (
    <React.Fragment key={w}>
      <span className="hero-typed-word">
        {word.map((c, i) => (
          <span
            key={i}
            className={c.last ? 'hero-char hero-char--last' : 'hero-char'}
            style={{ '--d': `${c.delay}ms`, '--g': `${c.gap}ms` } as React.CSSProperties}
          >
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
          <h1 className="display hero-title" aria-label={`${LINE_ONE} ${LINE_TWO}`}>
            <span className="line" aria-hidden="true">
              <Typed chars={ONE} />
            </span>{' '}
            <em className="line" aria-hidden="true">
              <Typed chars={TWO} />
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
