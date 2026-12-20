import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Check, Download, ExternalLink, FileText, Instagram, Mail, MapPin, MessageCircle, Share2 } from 'lucide-react';
import { getWhatsAppBookingUrl, SYD_PROFILE } from '../data/portfolio';
import { BpmWaveStrip } from './BpmWaveStrip';

const ModelViewer = lazy(() => import('./ModelViewer'));

export function ContactBookingPage() {
  const whatsappUrl = getWhatsAppBookingUrl();
  const mailtoUrl = `mailto:${SYD_PROFILE.contact.email}?subject=${encodeURIComponent(
    'DJ SYD Booking Inquiry'
  )}`;
  const rigRef = useRef<HTMLDivElement | null>(null);
  const [show3D, setShow3D] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const handleShareEpk = async () => {
    const shareUrl = window.location.href.split('#')[0];
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'DJ SYD — Official Portfolio',
          text: 'Check out DJ SYD (@sydx.dj) — Live Reels, Mixes & Bookings',
          url: shareUrl,
        });
        return;
      } catch {
        // Fallback to copy below if dismissed/unsupported
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      // Clipboard unavailable
    }
  };

  const isCoarsePointer =
    typeof window !== 'undefined' && window.matchMedia?.('(pointer: coarse)').matches;

  useEffect(() => {
    const el = rigRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShow3D(true);
          observer.disconnect();
        }
      },
      { rootMargin: '250px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="contact" className="page-section contact-page">
      {/* Compact Intro + Mini Floating 3D FLX4 */}
      <div className="about-rig-grid">
        <div className="about-col">
          <span className="section-label">ABOUT</span>
          <h2 className="statement-headline">{SYD_PROFILE.introHeadline}</h2>
          <p className="statement-copy" style={{ marginTop: '16px' }}>
            {SYD_PROFILE.introBody}
          </p>

          <div className="about-tags-wrap">
            <div className="equipment-pills" style={{ justifyContent: 'flex-start' }}>
              {SYD_PROFILE.genres.map((genre) => (
                <span key={genre} className="equipment-pill equipment-pill--accent">
                  {genre}
                </span>
              ))}
            </div>
            <div className="equipment-pills" style={{ justifyContent: 'flex-start', marginTop: '8px' }}>
              {SYD_PROFILE.eventTypes.map((ev) => (
                <span key={ev} className="equipment-pill">
                  {ev}
                </span>
              ))}
              {SYD_PROFILE.setupTags.map((tag) => (
                <span key={tag} className="equipment-pill">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div ref={rigRef} className="mini-flx4-wrap" aria-label="Pioneer DDJ-FLX4 3D preview">
          {show3D && (
            <Suspense fallback={null}>
              <ModelViewer
                url="./media/flx4/ddj-flx4.glb"
                width="100%"
                height="100%"
                environment="none"
                exposure={1.15}
                autoRotate
                autoRotateSpeed={0.55}
                autoRotateDelay={1.8}
                dragRotate
                turntable
                ring
                ringColor="#ff5900"
                zoom={false}
                hoverTilt={isCoarsePointer ? 0 : 0.08}
                float={isCoarsePointer ? 0 : 0.14}
                shadow={false}
                fit={0.78}
                startAngle={-28}
                tilt={24}
              />
            </Suspense>
          )}
        </div>
      </div>

      {/* Direct Booking & Contact */}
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

          <div className="contact-cta-actions">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pill-btn pill-btn--orange pill-btn--lg"
            >
              <MessageCircle size={17} />
              Book on WhatsApp
            </a>
            <div className="contact-utility-row">
              <button
                type="button"
                className="pill-btn pill-btn--ghost"
                onClick={() => void handleShareEpk()}
              >
                {copiedLink ? <Check size={14} /> : <Share2 size={14} />}
                {copiedLink ? 'Link Copied' : 'Share Link'}
              </button>
              <a
                href="./media/syd-press.jpg"
                download="DJ-SYD-Press-Photo.jpg"
                className="pill-btn pill-btn--ghost"
              >
                <Download size={14} />
                Press Photo
              </a>
              <a
                href="./media/DJ-SYD-EPK.pdf"
                download="DJ-SYD-EPK.pdf"
                className="pill-btn pill-btn--ghost"
              >
                <FileText size={14} />
                EPK PDF
              </a>
            </div>
          </div>
        </div>

        <div className="direct-links-grid">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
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
            rel="noopener noreferrer"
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

      <BpmWaveStrip />
    </section>
  );
}
