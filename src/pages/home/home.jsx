import { useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './home.module.css';
import LidarScene from '../../components/lidar/LidarScene';
import Engine from '../../components/engine/Engine';
import { blogPosts } from '../../content';
import { formatDate } from '../../content/blogMeta';
import { CATEGORIES, TERMS } from '../../content/glossary';

const SENSORS = [
  { id: 'lidar', name: 'Lidar', desc: 'Lazer darbeleriyle çevrenin üç boyutlu nokta bulutunu çıkarır.' },
  { id: 'radar', name: 'Radar', desc: 'Radyo dalgalarıyla mesafeyi ve hızı ölçer.' },
  { id: 'camera', name: 'Kamera', desc: 'Araç, yaya ve şerit gibi nesneleri tanımaya yarar.' },
];

const OTTO = '/blogs/otto'; // etkileşimli kesitle ayrıca tanıtılıyor

const [featuredGuide, ...otherGuides] = blogPosts.filter((post) => post.audience === 'rehber');
const articles = blogPosts.filter((post) => post.audience === 'teknik' && post.link !== OTTO).slice(0, 3);

const SectionHead = ({ title, text, to, linkText }) => (
  <div className={styles.sectionHead}>
    <div>
      <h2>{title}</h2>
      <p>{text}</p>
    </div>
    <Link to={to}>{linkText}</Link>
  </div>
);

const Home = () => {
  const [sensors, setSensors] = useState({ lidar: true, radar: true, camera: true });
  const toggle = (id) => setSensors((current) => ({ ...current, [id]: !current[id] }));

  return (
    <>
      <section className={styles.hero}>
        <LidarScene {...sensors} />
        <div className={`container ${styles.heroInner}`}>
          <div className={styles.heroText}>
            <h1>Aracınız yolu böyle görüyor.</h1>
            <p>
              Elektrikli araçlar, sürüş destek sistemleri ve araç yazılımı. Günlük dille özet,
              mühendis için teknik detay.
            </p>
            <div className={styles.buttons}>
              <Link to="/rehber" className="btn btn-primary">Kullanıcı rehberi</Link>
              <Link to="/teknik" className="btn">Teknik makaleler</Link>
            </div>
          </div>

          <fieldset className={styles.sensors}>
            <legend className="sr-only">Sensörleri aç veya kapat</legend>
            {SENSORS.map(({ id, name, desc }) => (
              <label key={id}>
                <input type="checkbox" checked={sensors[id]} onChange={() => toggle(id)} />
                <span><strong>{name}</strong>{desc}</span>
              </label>
            ))}
          </fieldset>
        </div>
      </section>

      <section className={styles.guides}>
        <div className="container">
          <SectionHead
            title="Kullanıcı rehberi" text="Aracınızı kullanırken işinize yarayacak bilgiler, sade dille."
            to="/rehber" linkText="Rehberdeki bütün yazılar"
          />
          <div className={styles.guideLayout}>
            <Link to={featuredGuide.link} className={styles.featured}>
              <img src={featuredGuide.image} alt="" width="1600" height="1040" />
              <h3>{featuredGuide.title}</h3>
              <p>{featuredGuide.excerpt}</p>
            </Link>
            <div className={styles.guideList}>
              {otherGuides.slice(0, 3).map(({ link, image, title, date }) => (
                <Link key={link} to={link}>
                  <img src={image} alt="" width="1600" height="1040" loading="lazy" />
                  <span>
                    <h3>{title}</h3>
                    <time dateTime={date}>{formatDate(date)}</time>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="theme-light">
        <section className={styles.technical}>
          <div className="container">
            <SectionHead
              title="Teknik makaleler" text="Mühendisler ve öğrenciler için çalışma prensipleri ve şemalar."
              to="/teknik" linkText="Bütün teknik makaleler"
            />
            <div className={styles.engineLayout}>
              <div>
                <h3>Otto motorun dört zamanı</h3>
                <p>
                  Krank açısını kaydırın, supapların ve pistonun birlikte nasıl hareket ettiğini kesit
                  üzerinde izleyin.
                </p>
                <div className={styles.buttons}>
                  <Link to={OTTO} className="btn btn-primary">Makaleyi oku</Link>
                  <Link to="/simulasyonlar/piston-simulasyonu" className="btn">Piston simülasyonunu aç</Link>
                </div>
              </div>
              <Engine />
            </div>
          </div>
        </section>

        <section className={`container ${styles.articles}`}>
          {articles.map(({ link, image, title, excerpt }) => (
            <Link key={link} to={link}>
              <img src={image} alt="" width="1600" height="1040" loading="lazy" />
              <h3>{title}</h3>
              <p>{excerpt}</p>
            </Link>
          ))}
        </section>

        <section className={styles.glossary}>
          <div className="container">
            <SectionHead
              title="Teknoloji Sözlüğü"
              text={`${CATEGORIES.length} kategoride ${TERMS.length} terim: kısa açıklama, teknik detay ve kaynak.`}
              to="/vocabulary" linkText="Sözlüğü aç"
            />
            <div className={styles.categories}>
              {CATEGORIES.map(({ id, name, terms }) => (
                <Link key={id} to={`/vocabulary#kategori-${id}`}>
                  {name} <span>{terms.length}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Home;
