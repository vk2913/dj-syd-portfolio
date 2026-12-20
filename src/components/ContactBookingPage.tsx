import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Check, Download, ExternalLink, Instagram, Mail, MapPin, MessageCircle, Share2 } from 'lucide-react';
import { getWhatsAppBookingUrl, SYD_PROFILE } from '../data/portfolio';
import { StarButton } from './ui/star-button';

const ModelViewer = lazy(() => import('./ModelViewer'));
const GhostFibers = lazy(() => import('./GhostFibers'));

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

  const canRenderFibers = useMemo(() => {
    try {
      const nav = navigator as { deviceMemory?: number; connection?: { saveData?: boolean } };
      if (nav.connection?.saveData || (typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 2)) {
        return false;
      }
      const c = document.createElement('canvas');
      return Boolean(c.getContext('webgl2'));
    } catch {
      return false;
    }
  }, []);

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
      {show3D && canRenderFibers && (
        <div className="contact-bg-fibers" aria-hidden="true">
          <Suspense fallback={null}>
            <GhostFibers
              glowColor="#ff5900"
              lineColor="#ffd2ad"
              secondaryColor="#7c1e00"
              gradient="depth"
              layers={2}
              waves={1}
              twist={1.2}
              threads={isCoarsePointer ? 36 : 56}
              fiberStyle="dots"
              depthOfField={0.85}
              speed={0.45}
              flow={0.35}
              brightness={0.95}
              glow={0.78}
              vignette={0.45}
              grain={0.04}
              hoverEffect="focus"
              intro
              mouseInteraction={!isCoarsePointer}
              pulseOnClick={false}
              dpr={isCoarsePointer ? 1.1 : 1.5}
            />
          </Suspense>
        </div>
      )}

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
            <StarButton
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="orange"
              size="lg"
              icon={<MessageCircle size={17} />}
            >
              Book on WhatsApp
            </StarButton>
            <div className="contact-utility-row">
              <StarButton
                type="button"
                variant="amber"
                icon={copiedLink ? <Check size={15} /> : <Share2 size={15} />}
                onClick={() => void handleShareEpk()}
              >
                {copiedLink ? 'Link Copied' : 'Share Link'}
              </StarButton>
              <StarButton
                href="./media/syd-press.jpg"
                download="DJ-SYD-Press-Photo.jpg"
                variant="ghost"
                icon={<Download size={15} />}
              >
                Press Photo
              </StarButton>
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
    </section>
  );
}
