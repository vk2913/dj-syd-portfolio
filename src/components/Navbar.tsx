import { useEffect, useState } from 'react';
import { X } from 'lucide-react';

interface NavbarProps {
  onNavigate: (id: string) => void;
}

function formatGmtOffset(date: Date): string {
  const offsetMin = -date.getTimezoneOffset();
  const sign = offsetMin >= 0 ? '+' : '-';
  const abs = Math.abs(offsetMin);
  const hrs = Math.floor(abs / 60);
  const mins = abs % 60;
  return mins === 0 ? `GMT${sign}${hrs}` : `GMT${sign}${hrs}:${String(mins).padStart(2, '0')}`;
}

export function Navbar({ onNavigate }: NavbarProps) {
  const [now, setNow] = useState(() => new Date());
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const timeString = now.toLocaleTimeString('en-GB', { hour12: false });
  const offsetLabel = formatGmtOffset(now);

  const navItems = [
    { idx: '01', label: 'DJ SYD // Hero', target: 'hero' },
    { idx: '02', label: 'Instagram & Reels', target: 'instagram-reels' },
    { idx: '03', label: 'Intro & Bookings', target: 'intro-booking' },
  ];

  const handleLinkClick = (target: string) => {
    setMenuOpen(false);
    onNavigate(target);
  };

  return (
    <>
      <header className="site-header">
        <div className="clock-readout">
          {offsetLabel} // LOCAL {timeString}
        </div>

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
          <button
            type="button"
            className="pill-btn pill-btn--light"
            onClick={() => onNavigate('intro-booking')}
          >
            Book DJ SYD
          </button>
        </div>
      </header>

      {menuOpen && (
        <div className="nav-drawer" role="dialog" aria-modal="true" aria-label="Site navigation">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="clock-readout">@SYDX.DJ // 3-PAGE PORTFOLIO</span>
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
                <span className="nav-drawer__idx">{item.idx}</span>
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
              fontFamily: 'var(--font-mono)',
              fontSize: '12px',
              color: 'var(--text-muted)',
            }}
          >
            <span>INSTAGRAM // @SYDX.DJ</span>
            <span>AFRO • TECHNO • BOLLYTECH • OPEN FORMAT</span>
          </div>
        </div>
      )}
    </>
  );
}
