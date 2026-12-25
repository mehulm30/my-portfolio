import React from 'react';
import { EMAIL, WHATSAPP } from '../data/contact';
import { LINKS } from '../data/profile';
import ContactForm from './ContactForm';

const isMobile = typeof navigator !== 'undefined' && /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
const subject = encodeURIComponent('Hello Mehul');
const body = encodeURIComponent('Hi Mehul,\n');
const emailHref = isMobile
  ? `mailto:${EMAIL}?subject=${subject}&body=${body}`
  : `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=${subject}&body=${body}`;

const ROWS = [
  { label: 'Email', hint: 'say hi', href: emailHref, icon: 'bi-envelope' },
  { label: 'WhatsApp', hint: 'quick chat', href: `https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Hi Mehul, I came across your portfolio.')}`, icon: 'bi-whatsapp' },
  { label: 'LinkedIn', hint: 'connect', href: LINKS.linkedin, icon: 'bi-linkedin' },
  { label: 'GitHub', hint: 'code', href: LINKS.github, icon: 'bi-github' },
  { label: 'Resume', hint: 'PDF', href: LINKS.resume, icon: 'bi-file-earmark-text' },
];

const Contact = ({ notify }) => (
  <section id="contact" className="contact">
    <div className="container contact-grid">
      <div data-aos="fade-up">
        <p className="eyebrow eyebrow-ink">CONTACT</p>
        <h2 className="contact-title">Let's<br />talk.</h2>
        <p className="contact-sub">Roles, projects, or a debate about the best test framework. I reply faster than a flaky test retries.</p>
        <ContactForm notify={notify} />
      </div>
      <div className="contact-rows" data-aos="fade-up" data-aos-delay="100">
        {ROWS.map((r) => (
          <a key={r.label} href={r.href} target="_blank" rel="noopener noreferrer" className="contact-row">
            <span><i className={`bi ${r.icon}`} aria-hidden="true"></i> {r.label}</span>
            <span className="contact-hint">{r.hint} ↗</span>
          </a>
        ))}
      </div>
    </div>
  </section>
);

export default Contact;
