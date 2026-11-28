'use client';

import React, { useEffect, useState } from 'react';
import { ArrowUp, Phone } from 'lucide-react';
import { TUTOR_PHONE_DISPLAY, TUTOR_PHONE_TEL, TUTOR_WHATSAPP_URL } from '@/lib/tutor';
import { PhoneIcon, WhatsAppIcon } from './contact';

// Desktop: bottom-right floating buttons; Mobile (<640px): clean sticky 2-button bar when inline CTAs scroll off-screen
export default function FloatingButtons({ whatsappHref = TUTOR_WHATSAPP_URL }: { whatsappHref?: string }) {
  const [showTop, setShowTop] = useState(false);
  const [bookingInView, setBookingInView] = useState(true);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const targets = Array.from(document.querySelectorAll('.t-actions'));
    if (!targets.length) {
      setBookingInView(false);
      return;
    }
    const visible = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
      setBookingInView(visible.size > 0);
    });
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  const toTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    document.querySelector<HTMLElement>('.t-wordmark')?.focus({ preventScroll: true });
  };

  const showMobileBar = !bookingInView;

  return (
    <>
      <div className="t-float">
        <button
          type="button"
          className={`t-float-top${showTop ? ' is-on' : ''}`}
          onClick={toTop}
          aria-label="Back to top"
          tabIndex={showTop ? 0 : -1}
          aria-hidden={!showTop}
        >
          <ArrowUp size={20} aria-hidden="true" />
        </button>
        <a
          href={TUTOR_PHONE_TEL}
          className={`t-float-call${bookingInView ? ' is-aside' : ''}`}
          aria-label={`Call ${TUTOR_PHONE_DISPLAY}`}
        >
          <Phone size={22} aria-hidden="true" />
        </a>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className={`t-float-wa${bookingInView ? ' is-aside' : ''}`}
          aria-label="Chat on WhatsApp to book a free trial class (opens in a new tab)"
        >
          <WhatsAppIcon size={28} />
        </a>
      </div>

      <div className={`t-mobile-bar${showMobileBar ? ' is-visible' : ''}`} aria-hidden={!showMobileBar}>
        <a href={TUTOR_PHONE_TEL} className="t-call" tabIndex={showMobileBar ? 0 : -1}>
          <PhoneIcon size={17} />
          <span>Call</span>
        </a>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="t-book"
          tabIndex={showMobileBar ? 0 : -1}
        >
          <WhatsAppIcon size={18} />
          <span>Book Free Trial</span>
        </a>
      </div>
    </>
  );
}
