import { useEffect, useState } from 'react';
import Icon, { LogoMark } from '../icons.jsx';
import { SECTIONS, profile } from '../data.js';

const LINKS = SECTIONS.filter((s) => s.id !== 'inicio');

export default function Nav({ active }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const activeId = SECTIONS[active]?.id;

  return (
    <header className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-in">
        <a className="logo" href="#inicio" aria-label={`${profile.name}, voltar ao início`}>
          <LogoMark />
          <span>{profile.name}</span>
        </a>

        <nav className="nav-links" aria-label="Seções">
          {LINKS.map((s) => (
            <a key={s.id} href={`#${s.id}`} className={activeId === s.id ? 'on' : ''}>
              {s.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a className="btn btn-primary nav-cta" href="#contato">
            Vamos conversar
          </a>
          <button
            type="button"
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            onClick={() => setOpen(!open)}
          >
            <Icon name={open ? 'close' : 'menu'} size={22} />
          </button>
        </div>
      </div>

      {open && (
        <nav id="menu-mobile" className="nav-mobile" aria-label="Seções">
          {LINKS.map((s) => (
            <a key={s.id} href={`#${s.id}`} onClick={() => setOpen(false)} className={activeId === s.id ? 'on' : ''}>
              {s.label}
              <Icon name="arrow" size={18} />
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
