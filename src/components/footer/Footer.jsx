import React, { useSyncExternalStore } from 'react';
import styles from './footer.module.css'; // 1. CSS Modülünü içeri alıyoruz
import { config } from '@fortawesome/fontawesome-svg-core'
import '@fortawesome/fontawesome-svg-core/styles.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons'
import { faGlobe } from '@fortawesome/free-solid-svg-icons'

// CSS yukarıda statik yükleniyor; simgeler JS çalışmadan da doğru boyutta görünür
config.autoAddCss = false;

const subscribe = () => () => {};
const getYear = () => new Date().getFullYear();
// HTML build yılında üretilir; hydration aynı yılla başlar, sonra güncel yıla geçer
const getBuildYear = () => import.meta.env.BUILD_YEAR;

const Footer = () => {
  const year = useSyncExternalStore(subscribe, getYear, getBuildYear);

  return (
    <footer className={styles.footer}> {/* 2. className="footer" yerine styles.footer */}
      <div className={styles.container}>
        <div className={styles.footerContent}>
          <div className={styles.footerInfo}>
            <p className={styles.developer}>
              Geliştiren: <strong>
                <a href="https://arifemredikici.com/" target="_blank" rel="noopener noreferrer">
                  Arif Emre Dikici
                </a>
              </strong> - Automotive Technology Student & Full-stack Developer
            </p>
          </div>
          <div className={styles.footerSocial}>
            <a href="https://github.com/arifdkc" className={styles.socialLink} target="_blank" rel="noopener noreferrer">
              <FontAwesomeIcon icon={faGithub} />
            </a>
            <a href="https://www.linkedin.com/in/arif-emre-dikici-315545294/" className={styles.socialLink} target="_blank" rel="noopener noreferrer">
              <FontAwesomeIcon icon={faLinkedin} />
            </a>
            <a href="https://arifemredikici.com/" className={styles.socialLink} target="_blank" rel="noopener noreferrer">
              <FontAwesomeIcon icon={faGlobe} />
            </a>
          </div>
        </div>
        <div className={styles.footerCopyright}>
          <p>
            ©{year} Automotive Technologies Blog created by <a href="https://arifemredikici.com/">Arif Emre Dikici</a> - Tüm hakları saklıdır.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;