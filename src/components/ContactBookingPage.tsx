import { useState } from 'react';
import { Check, Copy, ExternalLink, Instagram, Mail, MapPin, MessageCircle } from 'lucide-react';
import { SYD_PROFILE } from '../data/portfolio';

export function ContactBookingPage() {
  const [name, setName] = useState('');
  const [eventType, setEventType] = useState('Club Night / Residency');
  const [cityDate, setCityDate] = useState('');
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);

  const hasWhatsapp = Boolean(SYD_PROFILE.contact.whatsappNumber);
  const hasEmail = Boolean(SYD_PROFILE.contact.email);

  const bookingBrief = `BOOKING INQUIRY — DJ SYD (@${SYD_PROFILE.handle})
Name / Promoter: ${name || 'Not specified'}
Event Format: ${eventType}
Target City & Date: ${cityDate || 'TBD'}
Details / Sound Setup: ${notes || 'Requesting availability, tech rider, and booking quote.'}`;

  const whatsappHref = hasWhatsapp
    ? `https://wa.me/${SYD_PROFILE.contact.whatsappNumber}?text=${encodeURIComponent(bookingBrief)}`
    : undefined;

  const mailtoHref = hasEmail
    ? `mailto:${SYD_PROFILE.contact.email}?subject=${encodeURIComponent(
        `DJ SYD Booking Inquiry — ${eventType}`
      )}&body=${encodeURIComponent(bookingBrief)}`
    : undefined;

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(bookingBrief);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <section id="intro-booking" className="page-section contact-page">
      <div className="page-top-meta">
        <span className="section-label">// PAGE 03 — INTRO &amp; BOOKING DETAILS</span>
        <span className="section-label">DIRECT CONTACT // @{SYD_PROFILE.handle.toUpperCase()}</span>
      </div>

      {/* Intro Block */}
      <div className="intro-block reveal-up">
        <h2 className="statement-headline">{SYD_PROFILE.introHeadline}</h2>

        <div className="statement-grid" style={{ marginTop: '36px' }}>
          <p className="statement-copy">{SYD_PROFILE.introBody}</p>

          <div className="equipment-block">
            <div className="equipment-title">SOUND // GENRES</div>
            <div className="equipment-pills" style={{ marginBottom: '18px' }}>
              {SYD_PROFILE.genres.map((genre) => (
                <span key={genre} className="equipment-pill" style={{ borderColor: 'rgba(255, 89, 0, 0.55)' }}>
                  {genre}
                </span>
              ))}
            </div>

            <div className="equipment-title">STANDARD RIDER &amp; SETUP</div>
            <div className="equipment-pills">
              {SYD_PROFILE.equipment.map((gear) => (
                <span key={gear} className="equipment-pill">
                  {gear}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Direct Channels + Booking Form Split */}
      <div className="contact-booking-grid reveal-up">
        {/* Left: Direct Channels */}
        <div className="contact-channels-col">
          <div className="section-label" style={{ marginBottom: '14px' }}>
            DIRECT CHANNELS
          </div>

          <a
            href={SYD_PROFILE.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="contact-channel-card"
          >
            <div className="contact-channel-icon">
              <Instagram size={18} />
            </div>
            <div className="contact-channel-meta">
              <span className="contact-channel-label">INSTAGRAM</span>
              <span className="contact-channel-value">@{SYD_PROFILE.handle}</span>
            </div>
            <ExternalLink size={15} className="contact-channel-arrow" />
          </a>

          <div className="contact-channel-card">
            <div className="contact-channel-icon">
              <MessageCircle size={18} />
            </div>
            <div className="contact-channel-meta">
              <span className="contact-channel-label">WHATSAPP</span>
              <span className="contact-channel-value">{SYD_PROFILE.contact.whatsappDisplay}</span>
            </div>
            {whatsappHref ? (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="pill-btn pill-btn--orange"
                style={{ padding: '7px 14px', fontSize: '12px' }}
              >
                Message
              </a>
            ) : (
              <span className="contact-pending-tag">Set in portfolio.ts</span>
            )}
          </div>

          <div className="contact-channel-card">
            <div className="contact-channel-icon">
              <Mail size={18} />
            </div>
            <div className="contact-channel-meta">
              <span className="contact-channel-label">BOOKING EMAIL</span>
              <span className="contact-channel-value">{SYD_PROFILE.contact.emailDisplay}</span>
            </div>
            {mailtoHref ? (
              <a
                href={mailtoHref}
                className="pill-btn pill-btn--light"
                style={{ padding: '7px 14px', fontSize: '12px' }}
              >
                Email
              </a>
            ) : (
              <span className="contact-pending-tag">Set in portfolio.ts</span>
            )}
          </div>

          <div className="booking-details-box">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--accent-bright)' }}>
              <MapPin size={14} />
              <span>{SYD_PROFILE.contact.location}</span>
            </div>
            <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.82)', marginTop: '10px', lineHeight: 1.55 }}>
              {SYD_PROFILE.contact.bookingNote}
            </p>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)', marginTop: '10px' }}>
              * Set lengths: 90 min – 3 hr club sets · Custom mashup drops &amp; soundcheck rider available on request.
            </p>
          </div>
        </div>

        {/* Right: Booking Details Form */}
        <div className="booking-form-card">
          <div className="section-label">// SEND BOOKING INQUIRY</div>
          <h3 style={{ fontSize: '24px', fontWeight: 600, marginTop: '6px', marginBottom: '18px' }}>
            Book DJ SYD for Your Event
          </h3>

          <div className="form-field">
            <label htmlFor="page3-name">Your Name / Venue / Agency</label>
            <input
              id="page3-name"
              type="text"
              placeholder="e.g. Kabir / Club / Wedding Planner"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="form-field">
            <label htmlFor="page3-type">Event Format</label>
            <select
              id="page3-type"
              value={eventType}
              onChange={(e) => setEventType(e.target.value)}
            >
              <option>Club Night / Residency</option>
              <option>College Fest / Concert</option>
              <option>Destination Wedding / Sangeet</option>
              <option>Private Lounge / House Party</option>
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="page3-date">City &amp; Date</label>
            <input
              id="page3-date"
              type="text"
              placeholder="e.g. 14 Feb 2027 • Mumbai"
              value={cityDate}
              onChange={(e) => setCityDate(e.target.value)}
            />
          </div>

          <div className="form-field">
            <label htmlFor="page3-notes">Set Timing &amp; Sound Setup</label>
            <textarea
              id="page3-notes"
              rows={3}
              placeholder="Expected set duration, console setup (CDJ-3000 / controller), guest count..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>

          <div className="booking-actions-row">
            <button type="button" className="pill-btn pill-btn--ghost" onClick={() => void handleCopyBrief()}>
              {copied ? <Check size={14} /> : <Copy size={14} />}
              {copied ? 'Brief Copied!' : 'Copy Booking Brief'}
            </button>

            {whatsappHref && (
              <a href={whatsappHref} target="_blank" rel="noreferrer" className="pill-btn pill-btn--light">
                <MessageCircle size={14} />
                Send via WhatsApp
              </a>
            )}

            {mailtoHref && (
              <a href={mailtoHref} className="pill-btn pill-btn--light">
                <Mail size={14} />
                Send via Email
              </a>
            )}

            <a
              href={SYD_PROFILE.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="pill-btn pill-btn--orange"
            >
              <Instagram size={14} />
              DM @{SYD_PROFILE.handle}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
