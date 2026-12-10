import React from 'react';
import { ArrowRight, ArrowUpRight, ShieldCheck } from 'lucide-react';
import ContactButton from './ContactButton';
import EnquiryTimeline from './EnquiryTimeline';
import PipelineFlow from './PipelineFlow';
import RiseText from './RiseText';

// How a lead moves through one Hafeez Studio build: the website and the automation, designed together
const flow = [
  {
    title: 'A fast website',
    body: 'Visitors land on a quick, mobile-first site and reach you in one tap via WhatsApp or a short form.',
  },
  {
    title: 'An assistant that answers',
    body: 'A private AI assistant trained on your services answers common questions and collects what you need to quote.',
  },
  {
    title: 'Follow-up on autopilot',
    body: 'The lead lands in your sheet or CRM, a meeting gets booked, and the customer is confirmed on WhatsApp.',
  },
];

// An illustration of how the pieces fit together, not a client case study
const example = [
  {
    time: '10:02 pm',
    role: 'Patient · WhatsApp',
    kind: 'patient' as const,
    text: 'Hi, what are your knee consultation fees and tomorrow morning timings?',
  },
  {
    time: '10:02 pm',
    role: 'AI Assistant',
    kind: 'assistant' as const,
    text: 'Replies from your price list & timings, then asks which slot suits them.',
  },
  {
    time: '10:04 pm',
    role: 'AI Assistant',
    kind: 'assistant' as const,
    text: 'Books the 11:30 am slot in your calendar and sends the patient a confirmation.',
  },
  {
    time: '8:30 am',
    role: 'Google Sheet Sync',
    kind: 'sync' as const,
    text: 'Your front desk opens the sheet and sees the booking, with the conversation attached.',
  },
];

const offers = [
  {
    title: 'WhatsApp & website assistant',
    body: 'Answers common questions from your own price lists and FAQs, collects details, and books appointments. Hands over to a person when it is unsure.',
  },
  {
    title: 'Lead follow-up',
    body: 'Every enquiry lands in your Google Sheet or CRM, gets an instant reply, and reminders go out automatically so nobody slips through.',
  },
  {
    title: 'Paperwork & data entry',
    body: 'Pulls details out of invoices, forms and PDFs into your sheets, so your team stops retyping the same information.',
  },
  {
    title: 'Your own AI tool or web app',
    body: 'When you need a product of your own: logins, payments and AI features built into one app.',
  },
];

// Pipelines we built and run ourselves on live sites; describe only what they actually do, no unverified numbers
const pipelines = [
  {
    title: 'Reading government job notices',
    site: 'India Job Notice',
    url: 'https://www.indiajobnotice.com/',
    domain: 'indiajobnotice.com',
    source: 'Official recruitment sites',
    step: 'AI reads each notice',
    outputs: ['Age limit by category', 'Last date', 'Posts', 'Qualification'],
    body: 'Three times a day it checks official recruitment sites for new notices. AI reads each one and pulls out the posts, last dates, qualifications and age limits for every category, so visitors can see which jobs they qualify for.',
  },
  {
    title: 'Daily current affairs for exam prep',
    site: 'ExamNation',
    url: 'https://examnation.in/',
    domain: 'examnation.in',
    source: 'Official releases',
    step: 'AI writes the note',
    outputs: ['Practice question', 'Short note', 'Subject tag', 'Exam tag'],
    body: 'Every day it turns official releases into short, exam-focused notes, tags each one by subject and exam, and writes practice questions from them for UPSC, KPSC and Karnataka exam candidates.',
  },
];

const ordinal = ['First', 'Then', 'Finally'];

export default function AiCapabilities() {
  return (
    <section id="ai-solutions" className="section section--tint">
      <div className="container-custom">
        <div className="section-head">
          <h2 className="section-title">
            AI that takes repetitive work <em>off your team&apos;s plate.</em>
          </h2>
          <p className="section-lede">
            Practical assistants and automations, connected to the tools you already use: WhatsApp, Google Sheets, your CRM.
            We build them together with your website, so every enquiry is caught, answered and followed up.
          </p>
        </div>

        <ol className="flow" aria-label="How a new enquiry flows through your business">
          {flow.map((step, i) => (
            <li key={step.title}>
              <span className="flow-step">{ordinal[i]}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>

        <div className="ai-grid">
          <figure className="example">
            <figcaption className="example-title">A clinic enquiry at 10pm, handled before morning</figcaption>
            <EnquiryTimeline steps={example} />
            <p className="example-note">
              <ShieldCheck size={18} aria-hidden="true" />
              <span>Patient and customer details stay in your accounts and are never used to train public AI models.</span>
            </p>
          </figure>

          <div>
            <h3 className="offers-title">What we can set up for you</h3>
            <ul className="offers">
              {offers.map((offer) => (
                <li key={offer.title}>
                  <h4>{offer.title}</h4>
                  <p>{offer.body}</p>
                </li>
              ))}
            </ul>
            <p className="ai-close">
              Most projects start with a two-week pilot on one real problem. AI work is quoted after a short call, once we
              understand how your business runs today.
            </p>
            <ContactButton>
              <span>Book a discovery call</span>
              <ArrowRight size={17} aria-hidden="true" />
            </ContactButton>
          </div>
        </div>

        <div className="pipelines">
          <RiseText className="pipelines-title" text="AI pipelines we already run" />
          <p className="pipelines-lede">Two we built and keep running every day. Open either site to see what they produce.</p>
          <ul className="pipelines-list">
            {pipelines.map((p) => (
              <li key={p.title}>
                <PipelineFlow source={p.source} step={p.step} outputs={p.outputs} />
                <p className="label">{p.site}</p>
                <h4>{p.title}</h4>
                <p>{p.body}</p>
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="text-link">
                  <span>{p.domain}</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
