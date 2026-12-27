import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import styles from './navbar.module.css';
import { findPage } from '../../content';
import { AUDIENCES } from '../../content/blogMeta';

const LINKS = [
  ...Object.values(AUDIENCES).map(({ name, path }) => ({ name, path })),
  { name: 'Simülasyonlar', path: '/simulasyonlar' },
  { name: 'Sözlük', path: '/vocabulary' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname } = useLocation();

  // Yazıların adresi /blogs altında; menüde ait oldukları bölüm işaretlenir
  const section = AUDIENCES[findPage(pathname).audience]?.path ?? pathname;
  const isActive = (path) => section === path || section.startsWith(`${path}/`);
  const closeMenu = () => setIsOpen(false);

  return (
    <header className={styles.navbar} onKeyDown={(e) => e.key === 'Escape' && closeMenu()}>
      <div className={`container ${styles.inner}`}>
        <Link to="/" className={styles.logo} onClick={closeMenu}>
          <img src="/logo_png.png" alt="Otomotiv Teknolojileri, ana sayfa" width="558" height="118" />
        </Link>

        <button
          type="button"
          className={styles.toggle}
          aria-label="Menü"
          aria-expanded={isOpen}
          aria-controls="ana-menu"
          onClick={() => setIsOpen(!isOpen)}
        >
          <svg viewBox="0 0 28 28" width="28" height="28" aria-hidden="true">
            <path d={isOpen ? 'M5 5L23 23M23 5L5 23' : 'M2 8H26M2 20H26'} stroke="currentColor" strokeWidth="3" />
          </svg>
        </button>

        <nav id="ana-menu" aria-label="Ana menü" className={`${styles.links} ${isOpen ? styles.open : ''}`}>
          {LINKS.map(({ name, path }) => (
            <Link key={path} to={path} aria-current={isActive(path) ? 'true' : undefined} onClick={closeMenu}>
              {name}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
