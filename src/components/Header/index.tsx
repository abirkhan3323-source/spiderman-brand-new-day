import { useState, useEffect } from 'react';
import { Nav, Logo, NavLinks, NavLink, TicketsButton } from './styles';

const SECTIONS = [
  { id: 'hero', label: 'Inicio' },
  { id: 'synopsis', label: 'Sinopsis' },
  { id: 'trailer', label: 'Tráiler' },
  { id: 'gallery', label: 'Galería' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <Nav $scrolled={scrolled}>
      <Logo href="#hero">
        SPIDER-MAN <span>BRAND NEW DAY</span>
      </Logo>
      <NavLinks>
        {SECTIONS.map((s) => (
          <NavLink key={s.id}>
            <a href={`#${s.id}`}>{s.label}</a>
          </NavLink>
        ))}
      </NavLinks>
      <TicketsButton href="https://www.sonypictures.es/" target="_blank" rel="noopener noreferrer">
        <span>Entradas</span>
      </TicketsButton>
    </Nav>
  );
}
