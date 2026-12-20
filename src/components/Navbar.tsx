import { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { getWhatsAppBookingUrl, SYD_PROFILE } from '../data/portfolio';
import { StarButton } from './ui/star-button';

interface NavbarProps {
  onNavigate: (id: string) => void;
}

export function Navbar({ onNavigate }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { label: 'Home', target: 'hero' },
    { label: 'Reels', target: 'instagram-reels' },
    { label: 'Tracks', target: 'tracks' },
    { label: 'Contact', target: 'contact' },
  ];

  const handleLinkClick = (target: string) => {
    setMenuOpen(false);
    onNavigate(target);
  };

  return (
    <>
      <header className="site-header">
        <button
          type="button"
          className="brand-wordmark"
          onClick={() => onNavigate('hero')}
        >
          {SYD_PROFILE.prefix} {SYD_PROFILE.name}
        </button>

        <button
          type="button"
          className="menu-trigger"
          onClick={() => setMenuOpen(true)}
          aria-label="Open navigation menu"
        >
          <span className="eq-bars" aria-hidden="true">
            <span className="eq-bar" />
            <span className="eq-bar" />
            <span className="eq-bar" />
            <span className="eq-bar" />
            <span className="eq-bar" />
          </span>
          <span className="menu-label">MENU</span>
        </button>

        <div className="header-actions">
          <StarButton
            href={getWhatsAppBookingUrl()}
            target="_blank"
            rel="noopener noreferrer"
            variant="light"
            icon={<MessageCircle size={14} />}
          >
            Book Now
          </StarButton>
        </div>
      </header>

      {menuOpen && (
        <div className="nav-drawer" role="dialog" aria-modal="true" aria-label="Site navigation">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="brand-wordmark">@{SYD_PROFILE.handle}</span>
            <button
              type="button"
              className="pill-btn pill-btn--ghost"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
            >
              <X size={16} />
              Close
            </button>
          </div>

          <nav className="nav-drawer__links">
            {navItems.map((item) => (
              <button
                key={item.target}
                type="button"
                className="nav-drawer__link"
                onClick={() => handleLinkClick(item.target)}
              >
                <span>{item.label}</span>
              </button>
            ))}
          </nav>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '12px',
              fontSize: '13px',
              color: 'var(--text-muted)',
            }}
          >
            <span>Afro · Techno · Bollywood</span>
            <a
              href={getWhatsAppBookingUrl()}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: 'var(--accent-bright)', fontWeight: 500 }}
            >
              Book on WhatsApp →
            </a>
          </div>
        </div>
      )}
    </>
  );
}
