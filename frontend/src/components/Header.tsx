import { useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import type { Page } from '../types';
import { navItems } from '../data/academyData';

interface HeaderProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNav = (page: Page) => {
    onNavigate(page);
    setMenuOpen(false);
  };

  // Determine active item (sports and training map together)
  const isActive = (id: Page) => {
    if (currentPage === id) return true;
    if ((currentPage === 'sports' || currentPage === 'training') && (id === 'sports' || id === 'training')) return true;
    return false;
  };

  return (
    <header className="site-header">
      <div className="header-inner page-container">
        <button
          className="brand"
          type="button"
          onClick={() => handleNav('home')}
          aria-label="Meyham Sports Academy"
        >
          <span className="brand-mark">
            <img src="/images/meyham-logo.jpg" alt="Meyham Sports Academy" />
          </span>
        </button>

        <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
          {navItems.map((item) => (
            <button
              className={`nav-link ${isActive(item.id) ? 'is-active' : ''}`}
              type="button"
              key={item.id}
              onClick={() => handleNav(item.id)}
            >
              {item.label}
            </button>
          ))}
          <button className="nav-cta" type="button" onClick={() => handleNav('contact')}>
            Start training <ArrowRight size={16} />
          </button>
        </nav>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  );
}
