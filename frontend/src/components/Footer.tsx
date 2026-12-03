import {
  Phone,
  Mail,
  MapPin,
  MessageSquare,
  ArrowUp,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import type { Page } from '../types';
import { navItems } from '../data/academyData';

interface FooterProps {
  onNavigate: (page: Page) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const phoneRaw = '917708538250';
  const displayPhone = '077085 38250';
  const phone2Raw = '918270079117';
  const displayPhone2 = '082700 79117';
  const email = 'meyhamsportsacademy@gmail.com';
  const addressText = 'Laksminagar 1, K. Vadamadurai, Kurudampalayam, Tamil Nadu 641017';
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    'Meyham Sports Academy, Laksminagar 1, K. Vadamadurai, Kurudampalayam, Tamil Nadu 641017'
  )}`;

  return (
    <footer className="site-footer">
      <div className="page-container footer-grid">
        {/* LEFT COLUMN: Logo & Academy Motto */}
        <div className="footer-col-left">
          <button
            className="footer-brand-interactive"
            type="button"
            onClick={() => onNavigate('home')}
            aria-label="Meyham Sports Academy - Home"
          >
            <div className="footer-logo-box">
              <img
                src="/images/meyham-logo.jpg"
                alt="Meyham Sports Academy Logo"
                className="footer-logo-img"
              />
            </div>
          </button>

          <p className="footer-brand-motto">
            Learn. Train. Excel.
            <br />
            <span>Together towards a champion generation.</span>
          </p>

          <p className="footer-brand-sub">
            Tamil Nadu&apos;s premier academy for Karate, Silambam, Archery, and holistic youth athletic excellence with 8 training branches across Coimbatore.
          </p>

          <div className="footer-social-row">
            <a
              href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent(
                'Hello Sensei! I would like to enquire about Meyham Sports Academy.'
              )}`}
              target="_blank"
              rel="noreferrer"
              className="footer-social-pill"
              title="Chat on WhatsApp"
            >
              <MessageSquare size={15} />
              <span>WhatsApp Us</span>
            </a>
            <a
              href={`tel:${displayPhone}`}
              className="footer-social-pill"
              title="Call Helpline"
            >
              <Phone size={14} />
              <span>Call Us</span>
            </a>
          </div>
        </div>

        {/* CENTER COLUMN: Quick Links */}
        <div className="footer-col-center">
          <div className="footer-heading-tag">
            <span>Explore Pages</span>
          </div>

          <nav className="footer-nav-list" aria-label="Footer Quick Links">
            {navItems.map((item) => (
              <button
                type="button"
                key={item.id}
                className="footer-nav-link"
                onClick={() => onNavigate(item.id)}
              >
                <ChevronRight size={15} className="footer-link-chevron" />
                <span>{item.label}</span>
              </button>
            ))}
          </nav>

          <div className="footer-quote-box">
            <Sparkles size={16} color="#38bdf8" />
            <p>
              “Your potential
              <br />
              <em>has no finish line.</em>”
            </p>
          </div>
        </div>

        {/* RIGHT COLUMN: Contact Details (Phone, Email, Address) */}
        <div className="footer-col-right">
          <div className="footer-heading-tag">
            <span>Contact &amp; Location</span>
          </div>

          <div className="footer-contact-items">
            {/* Phone Numbers */}
            <a href={`tel:${displayPhone}`} className="footer-contact-card">
              <div className="footer-contact-icon" style={{ background: 'rgba(0, 180, 216, 0.15)', color: '#38bdf8' }}>
                <Phone size={18} />
              </div>
              <div className="footer-contact-text">
                <small>Helpline 1</small>
                <strong>{displayPhone}</strong>
              </div>
            </a>

            <a href={`tel:${displayPhone2}`} className="footer-contact-card">
              <div className="footer-contact-icon" style={{ background: 'rgba(0, 180, 216, 0.15)', color: '#38bdf8' }}>
                <Phone size={18} />
              </div>
              <div className="footer-contact-text">
                <small>Helpline 2</small>
                <strong>{displayPhone2}</strong>
              </div>
            </a>

            {/* Email Address */}
            <a href={`mailto:${email}`} className="footer-contact-card">
              <div className="footer-contact-icon" style={{ background: 'rgba(56, 189, 248, 0.15)', color: '#38bdf8' }}>
                <Mail size={18} />
              </div>
              <div className="footer-contact-text">
                <small>Email Admissions</small>
                <strong>{email}</strong>
              </div>
            </a>

            {/* Academy Address */}
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="footer-contact-card"
              title="Open Google Maps directions"
            >
              <div className="footer-contact-icon" style={{ background: 'rgba(22, 156, 70, 0.18)', color: '#4ade80' }}>
                <MapPin size={18} />
              </div>
              <div className="footer-contact-text">
                <small>Academy Location (Coimbatore)</small>
                <strong style={{ fontSize: '13.5px', lineHeight: 1.45 }}>
                  {addressText}
                </strong>
              </div>
            </a>
          </div>
        </div>
      </div>

      {/* FOOTER BOTTOM BAR */}
      <div className="page-container footer-bottom-bar">
        <span>© {new Date().getFullYear()} Meyham Sports Academy. All rights reserved.</span>
        <button
          type="button"
          onClick={scrollToTop}
          className="footer-back-to-top"
          title="Scroll to top of page"
        >
          <span>Back to Top</span>
          <ArrowUp size={15} />
        </button>
      </div>
    </footer>
  );
}
