import React from 'react';
import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import ContactButton from './ContactButton';
import HeroProof from './HeroProof';

const WHATSAPP_URL =
  'https://wa.me/919886658462?text=' + encodeURIComponent("Hi Hafeez Studio, I'd like to discuss a project");

// Each word rises on its own; delays taper so the line reads as one gesture, not a metronome
const WORD_DELAYS = [0, 45, 85, 120, 150, 210, 250, 285, 315];

function Words({ text, from }: { text: string; from: number }) {
  return text.split(' ').map((word, i) => (
    <React.Fragment key={i}>
      <span className="hero-word" style={{ animationDelay: `${WORD_DELAYS[from + i] ?? 315}ms` }}>
        {word}
      </span>
      {i < text.split(' ').length - 1 && ' '}
    </React.Fragment>
  ));
}

const facts = ['Websites from ₹12,999', 'Live in 48 hours*', 'No monthly platform fees', 'You own the code'];

export default function Hero() {
  return (
    <section className="hero">
      <div className="container-custom hero-grid">
        <div className="hero-copy">
          <h1 className="display hero-title">
            <span className="line">
              <Words text="Websites that bring in enquiries." from={0} />
            </span>{' '}
            <em className="line">
              <Words text="AI that answers them." from={5} />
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
