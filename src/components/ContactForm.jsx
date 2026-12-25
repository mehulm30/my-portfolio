import React, { useEffect, useRef, useState } from 'react';
import { EMAIL } from '../data/contact';
import { CONTACT_FORM_KEY } from '../data/profile';

const isMobile = typeof navigator !== 'undefined' && /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

// Without a form key, fall back to a pre-filled email so messages still reach me.
const openEmail = ({ name, email, message }) => {
  const subject = encodeURIComponent(`Portfolio message from ${name}`);
  const body = encodeURIComponent(`${message}\n\n${name}\n${email}`);
  const url = isMobile
    ? `mailto:${EMAIL}?subject=${subject}&body=${body}`
    : `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=${subject}&body=${body}`;
  window.open(url, '_blank', 'noopener');
};

const EMPTY = { name: '', email: '', message: '', botcheck: '' };

const ContactForm = ({ notify }) => {
  const [form, setForm] = useState(EMPTY);
  const [sending, setSending] = useState(false);
  const [sentTo, setSentTo] = useState(''); // first name of the sender once a message goes through
  const [error, setError] = useState(false);
  const doneRef = useRef(null);

  // Move focus to the confirmation so screen-reader and keyboard users hear it.
  useEffect(() => { if (sentTo) doneRef.current?.focus(); }, [sentTo]);

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (form.botcheck) return; // a bot filled the hidden field

    if (!CONTACT_FORM_KEY) {
      openEmail(form);
      notify('Opening your email app. Hit send and I\u2019ll reply soon.');
      return;
    }

    setSending(true);
    setError(false);
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: CONTACT_FORM_KEY,
          subject: `Portfolio message from ${form.name}`,
          from_name: 'Portfolio contact form',
          name: form.name,
          email: form.email,
          message: form.message,
        }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message);
      setSentTo(form.name.trim().split(/\s+/)[0] || 'friend');
      setForm(EMPTY);
      notify('Message sent. All tests passed. \u2705');
    } catch {
      setError(true);
    } finally {
      setSending(false);
    }
  };

  if (sentTo) {
    return (
      <div className="cf-done" ref={doneRef} tabIndex={-1} role="status">
        <span className="cf-done-icon" aria-hidden="true"><i className="bi bi-check-lg"></i></span>
        <h3>Delivered!</h3>
        <p>No retries needed.</p>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <div className="cf-row">
        <label>
          <span>Name</span>
          <input name="name" value={form.name} onChange={update} required autoComplete="name" placeholder="Ada Lovelace" />
        </label>
        <label>
          <span>Email</span>
          <input name="email" type="email" value={form.email} onChange={update} required autoComplete="email" placeholder="ada@company.com" />
        </label>
      </div>
      <label>
        <span>Message</span>
        <textarea name="message" value={form.message} onChange={update} required rows={4} placeholder="We have a role, a project, or a bug you might enjoy…" />
      </label>
      <input type="checkbox" name="botcheck" className="cf-honeypot" tabIndex={-1} autoComplete="off" checked={!!form.botcheck} onChange={(e) => setForm((f) => ({ ...f, botcheck: e.target.checked ? 'yes' : '' }))} aria-hidden="true" />
      <button type="submit" className="btn btn-ink" disabled={sending}>
        {sending ? 'Sending…' : <>Send message <i className="bi bi-send" aria-hidden="true"></i></>}
      </button>
      {error && (
        <p className="cf-error" role="alert">
          <i className="bi bi-exclamation-triangle" aria-hidden="true"></i> That one failed to send. Your message is still here, so try again,
          or <a href={`mailto:${EMAIL}`}>email me directly</a>.
        </p>
      )}
    </form>
  );
};

export default ContactForm;
