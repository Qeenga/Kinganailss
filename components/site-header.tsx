'use client';
/* oxlint-disable next/no-html-link-for-pages -- Full page navigation keeps mobile links reliable on the hosted site. */

import { useEffect, useState } from 'react';
import { CalendarDays, Menu, Phone, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { bookingUrl } from '@/lib/site';

const navItems = [
  ['Főoldal', '/'],
  ['Ajándékutalvány', '/ajandekutalvany'],
  ['Szolgáltatások', '/szolgaltatasok'],
  ['Munkáim', '/munkaim'],
  ['Blog', '/blog'],
  ['Kapcsolat', '/kapcsolat'],
] as const;

export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (!isMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMenuOpen(false);
    };

    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [isMenuOpen]);

  return (
    <header className="site-header">
      <a className="brand" href="/" aria-label="Kinga Nails kezdőlap">
        <span>Kinga</span>
        <span className="brand-script">Nails</span>
      </a>

      <nav className="desktop-nav" aria-label="Fő navigáció">
        {navItems.map(([label, href]) => <a key={href} href={href} className={href === '/ajandekutalvany' ? 'gift-nav-link' : undefined}>{label}</a>)}
      </nav>

      <div className="header-actions">
        <a className="phone-link" href="tel:+36705516212">
          <Phone aria-hidden="true" size={16} />
          <span>+36 70 551 6212</span>
        </a>
        <Button
          render={<a href={bookingUrl} target="_blank" rel="noreferrer" aria-label="Időpontfoglalás" />}
          nativeButton={false}
          className="gold-button header-booking"
        >
          Időpontfoglalás
        </Button>

        <button
          type="button"
          className="mobile-menu-button"
          aria-label="Menü megnyitása"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen(true)}
        >
          <Menu aria-hidden="true" />
        </button>
      </div>

      {isMenuOpen && (
        <div className="mobile-menu-layer">
          <button
            type="button"
            className="mobile-menu-backdrop"
            aria-label="Menü bezárása"
            onClick={() => setIsMenuOpen(false)}
          />
          <dialog open className="mobile-sheet" aria-label="Mobil navigáció">
            <button
              type="button"
              className="mobile-sheet-close"
              aria-label="Menü bezárása"
              onClick={() => setIsMenuOpen(false)}
            >
              <X aria-hidden="true" />
            </button>
            <div className="mobile-sheet-header">
              <span className="brand">Kinga <span className="brand-script">Nails</span></span>
              <p>Professzionális körömstúdió Debrecenben</p>
            </div>
            <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobil navigáció">
              {navItems.map(([label, href], index) => (
                <a key={href} href={href} className={href === '/ajandekutalvany' ? 'gift-nav-link' : undefined}>
                  <span>0{index + 1}</span>{label}
                </a>
              ))}
            </nav>
            <div className="mobile-sheet-footer">
              <Button render={<a href={bookingUrl} target="_blank" rel="noreferrer" aria-label="Időpontot foglalok" />} nativeButton={false} className="gold-button">
                <CalendarDays aria-hidden="true" /> Időpontot foglalok
              </Button>
              <a href="tel:+36705516212"><Phone aria-hidden="true" /> +36 70 551 6212</a>
            </div>
          </dialog>
        </div>
      )}
    </header>
  );
}
