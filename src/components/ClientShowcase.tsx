import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import WorkShot from './WorkShot';

export interface ClientItem {
  name: string;
  url: string;
  domain: string;
  category: string;
  summary: string;
  shot: string;
  shotAlt: string;
  // Real client words, added only with the client's permission (see PRODUCT.md, Evidence on Hand)
  quote?: { text: string; author: string };
}

// Summaries describe only what is visible on the live sites; no outcome numbers until clients verify them
export const clientsData: ClientItem[] = [
  {
    name: 'Cambridge English School',
    url: 'https://www.cambridgeschooldbp.com/en',
    domain: 'cambridgeschooldbp.com',
    category: 'English-medium school',
    summary:
      "A school site in English and Kannada, from Pre-Nursery to Class 10, with admissions front and centre, parents' words, and school life in photos and video.",
    shot: '/clients/shots/cambridgeschool.jpg',
    shotAlt: 'Cambridge English School home screen on a phone',
  },
  {
    name: 'JointXperts',
    url: 'https://www.jointxperts.in/',
    domain: 'jointxperts.in',
    category: 'Orthopaedic clinic',
    summary:
      'A patient-friendly site for an orthopaedic surgeon, with appointment booking, WhatsApp and call buttons always one tap away.',
    shot: '/clients/shots/jointxperts.jpg',
    shotAlt: 'JointXperts home screen on a phone',
  },
  {
    name: 'Encourage India IAS Academy',
    url: 'https://www.encourageindiaias.com/',
    domain: 'encourageindiaias.com',
    category: 'Civil-services exam coaching',
    summary:
      'A course site covering every exam the academy teaches, in English and Kannada, with enrolment and call-back built in.',
    shot: '/clients/shots/encourageindiaias.jpg',
    shotAlt: 'Encourage India IAS Academy home screen on a phone',
  },
  {
    name: 'Construction Buddy',
    url: 'https://constructionbuddy.in/',
    domain: 'constructionbuddy.in',
    category: 'Home construction',
    summary:
      "A turnkey builder's site that walks families through packages and build stages, with WhatsApp and call always in reach.",
    shot: '/clients/shots/constructionbuddy.jpg',
    shotAlt: 'Construction Buddy home screen on a phone',
  },
  {
    name: 'ExamNation',
    url: 'https://examnation.in/',
    domain: 'examnation.in',
    category: 'Exam practice platform',
    summary:
      'Previous-year UPSC, KPSC, KEA and KSP papers taken as timed, negatively marked mock tests, switchable mid-question between English, Hindi and Kannada, with a subject-by-subject breakdown after. Plus daily current affairs, tagged to each exam, with practice questions.',
    shot: '/clients/shots/examnation.jpg',
    shotAlt: 'ExamNation home screen on a phone, headed "Previous-year papers, practised under exam conditions"',
  },
  {
    name: 'India Job Notice',
    url: 'https://www.indiajobnotice.com/',
    domain: 'indiajobnotice.com',
    category: 'Government jobs portal',
    summary:
      'A government-jobs portal where every listing is read from the official notice. Visitors can check which jobs fit their age, category and qualification, work out age limits, follow an exam calendar, and save jobs across devices.',
    shot: '/clients/shots/indiajobnotice.jpg',
    shotAlt: 'India Job Notice home screen on a phone, headed "Government jobs, verified"',
  },
];

export default function ClientShowcase() {
  return (
    <section id="work" className="section">
      <div className="container-custom">
        <div className="section-head">
          <h2 className="section-title">
            Sites we&apos;ve built, <em>live right now.</em>
          </h2>
          <p className="section-lede">
            A school, an orthopaedic practice, an exam academy, a construction firm, an exam-practice platform and a national job portal.
            Every one is live, so open them on your phone and judge the work for yourself.
          </p>
        </div>

        <ul className="work-row">
          {clientsData.map((client, i) => (
            <li key={client.name} className="work-item">
              <WorkShot href={client.url} name={client.name} src={client.shot} alt={client.shotAlt} index={i} />
              <h3>
                <a href={client.url} target="_blank" rel="noopener noreferrer">
                  {client.name}
                </a>
              </h3>
              <p className="label">{client.category}</p>
              <p className="work-summary">{client.summary}</p>
              {client.quote && (
                <blockquote style={{ margin: '12px 0', color: 'var(--text-primary)' }}>
                  “{client.quote.text}”
                  <footer className="label" style={{ marginTop: '6px' }}>
                    {client.quote.author}
                  </footer>
                </blockquote>
              )}
              <a href={client.url} target="_blank" rel="noopener noreferrer" className="text-link">
                <span>{client.domain}</span>
                <ArrowUpRight size={16} aria-hidden="true" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
        <p className="label work-swipe-hint">Swipe to see all six sites</p>
      </div>
    </section>
  );
}
