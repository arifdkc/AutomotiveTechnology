import { useSyncExternalStore } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styles from './footer.module.css';
import { config } from '@fortawesome/fontawesome-svg-core'
import '@fortawesome/fontawesome-svg-core/styles.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faGithub, faInstagram, faLinkedin, faYoutube } from '@fortawesome/free-brands-svg-icons'
import { faArrowUp, faGlobe } from '@fortawesome/free-solid-svg-icons'
import { TERMS } from '../../content/glossary';
import { INSTAGRAM_URL, YOUTUBE_URL } from '../../content/social';

// CSS yukarıda statik yükleniyor; simgeler JS çalışmadan da doğru boyutta görünür
config.autoAddCss = false;

const subscribe = () => () => {};
const getYear = () => new Date().getFullYear();
// HTML build yılında üretilir; hydration aynı yılla başlar, sonra güncel yıla geçer
const getBuildYear = () => import.meta.env.BUILD_YEAR;

const COLUMNS = [
  {
    title: 'Kullanıcı rehberi',
    links: [
      ['/blogs/bms-nedir', 'BMS nedir?'],
      ['/blogs/adas-nedir', 'ADAS nedir?'],
      ['/blogs/yazilim-tanimli-arac-ota-nedir', 'OTA güncelleme'],
      ['/blogs/yakit_tasarrufu', 'Yakıt tasarrufu'],
    ],
  },
  {
    title: 'Teknik makaleler',
    links: [
      ['/blogs/can-bus', 'CAN Bus'],
      ['/blogs/quattro-vs-xdrive', 'quattro ve xDrive'],
      ['/blogs/otto', 'Otto motor'],
      ['/blogs/wankel', 'Wankel motor'],
    ],
  },
  {
    title: 'Araçlar',
    links: [
      ['/simulasyonlar/piston-simulasyonu', 'Piston simülasyonu'],
      ['/simulasyonlar/can-simulator', 'CAN Bus simülasyonu'],
      ['/vocabulary', 'Teknoloji Sözlüğü'],
      ['/blogs', 'Bütün yazılar'],
    ],
  },
];

const SOCIAL = [
  [INSTAGRAM_URL, 'Instagram', faInstagram],
  [YOUTUBE_URL, 'YouTube', faYoutube],
  ['https://github.com/arifdkc', 'GitHub', faGithub],
  ['https://www.linkedin.com/in/arif-emre-dikici-315545294/', 'LinkedIn', faLinkedin],
  ['https://arifemredikici.com/', 'Kişisel site', faGlobe],
];

const RINGS = Array.from({ length: 14 }, (_, i) => 110 + i * 75);

const Footer = () => {
  const year = useSyncExternalStore(subscribe, getYear, getBuildYear);
  const navigate = useNavigate();

  const searchGlossary = (event) => {
    event.preventDefault();
    const query = new FormData(event.currentTarget).get('ara').trim();
    navigate(query ? `/vocabulary?ara=${encodeURIComponent(query)}` : '/vocabulary');
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.searchBand}>
        <svg viewBox="0 0 1360 230" preserveAspectRatio="xMaxYMax slice" aria-hidden="true" className={styles.rings}>
          {RINGS.map((radius) => (
            <ellipse
              key={radius} cx="1080" cy="250" rx={radius} ry={radius * 0.3}
              strokeDasharray={`0 ${6 + radius / 150}`} opacity={Math.max(0.25, 1 - radius / 1100)}
            />
          ))}
        </svg>
        <div className={`container ${styles.searchInner}`}>
          <div className={styles.searchText}>
            <h2>Bilmediğiniz bir terim mi var?</h2>
            <p>{TERMS.length} terimlik sözlükte Türkçe, İngilizce veya kısaltmasıyla arayın.</p>
          </div>
          <form action="/vocabulary" className={styles.search} onSubmit={searchGlossary}>
            <input type="search" name="ara" aria-label="Sözlükte ara" placeholder="krank, ABS, torque…" />
            <button type="submit">Ara</button>
          </form>
        </div>
      </div>

      <div className={`container ${styles.main}`}>
        <div className={styles.about}>
          <img src="/logo_png.png" alt="Otomotiv Teknolojileri" width="558" height="118" loading="lazy" />
          <p>
            Otomobil teknolojisini sürücüler için sade dille, mühendisler ve öğrenciler için teknik
            ayrıntısıyla anlatıyoruz.
          </p>
          <div className={styles.social}>
            {SOCIAL.map(([url, name, icon]) => (
              <a key={url} href={url} aria-label={name} target="_blank" rel="noopener noreferrer">
                <FontAwesomeIcon icon={icon} />
              </a>
            ))}
          </div>
        </div>

        {COLUMNS.map(({ title, links }) => (
          <nav key={title} aria-label={title} className={styles.column}>
            <h2>{title}</h2>
            {links.map(([to, name]) => <Link key={to} to={to}>{name}</Link>)}
          </nav>
        ))}
      </div>

      <div className={styles.bottom}>
        <div className={`container ${styles.bottomInner}`}>
          <span>© {year} Otomotiv Teknolojileri. Tüm hakları saklıdır.</span>
          <span>
            Geliştiren: <a href="https://arifemredikici.com/" target="_blank" rel="noopener noreferrer">Arif Emre Dikici</a>
          </span>
          <button type="button" onClick={() => window.scrollTo(0, 0)}>
            Başa dön <FontAwesomeIcon icon={faArrowUp} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
