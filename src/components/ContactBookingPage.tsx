import { ExternalLink, Instagram, Mail, MapPin, MessageCircle } from 'lucide-react';
import { getWhatsAppBookingUrl, SYD_PROFILE } from '../data/portfolio';

export function ContactBookingPage() {
  const whatsappUrl = getWhatsAppBookingUrl();
  const mailtoUrl = `mailto:${SYD_PROFILE.contact.email}?subject=${encodeURIComponent(
    'DJ SYD Booking Inquiry'
  )}`;

  return (
    <section id="contact" className="page-section contact-page">
      <div className="intro-block">
        <span className="section-label">ABOUT</span>
        <h2 className="statement-headline">{SYD_PROFILE.introHeadline}</h2>

        <div className="statement-grid" style={{ marginTop: '28px' }}>
          <p className="statement-copy">{SYD_PROFILE.introBody}</p>

          <div className="equipment-block">
            <div className="equipment-title">SOUND</div>
            <div className="equipment-pills" style={{ marginBottom: '16px' }}>
              {SYD_PROFILE.genres.map((genre) => (
                <span key={genre} className="equipment-pill equipment-pill--accent">
                  {genre}
                </span>
              ))}
            </div>

            <div className="equipment-title">RIG</div>
            <div className="equipment-pills">
              {SYD_PROFILE.setupTags.map((tag) => (
                <span key={tag} className="equipment-pill">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="contact-cards-section">
        <div className="contact-cta-banner">
          <div>
            <div className="section-label" style={{ color: 'var(--accent-bright)' }}>
              BOOKINGS &amp; INQUIRIES
            </div>
            <h3 className="contact-cta-title">Available for Clubs, Festivals &amp; Private Events</h3>
            <p className="contact-cta-sub">
              <MapPin size={14} style={{ display: 'inline', verticalAlign: '-2px', marginRight: '6px' }} />
              {SYD_PROFILE.contact.location}
            </p>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="pill-btn pill-btn--orange pill-btn--lg"
          >
            <MessageCircle size={17} />
            Book on WhatsApp
          </a>
        </div>

        <div className="direct-links-grid">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="contact-channel-card"
          >
            <div className="contact-channel-icon">
              <MessageCircle size={18} />
            </div>
            <div className="contact-channel-meta">
              <span className="contact-channel-label">WHATSAPP</span>
              <span className="contact-channel-value">{SYD_PROFILE.contact.whatsappDisplay}</span>
            </div>
            <ExternalLink size={15} className="contact-channel-arrow" />
          </a>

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

          <a href={mailtoUrl} className="contact-channel-card">
            <div className="contact-channel-icon">
              <Mail size={18} />
            </div>
            <div className="contact-channel-meta">
              <span className="contact-channel-label">EMAIL</span>
              <span className="contact-channel-value">{SYD_PROFILE.contact.email}</span>
            </div>
            <ExternalLink size={15} className="contact-channel-arrow" />
          </a>
        </div>
      </div>
    </section>
  );
}
