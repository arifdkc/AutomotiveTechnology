import { Children } from 'react';
import { Link } from 'react-router-dom';
import styles from './article.module.css';
import { AUDIENCES, formatDate } from '../../content/blogMeta';
import { INSTAGRAM_URL } from '../../content/social';

// Yazının bir bölümü; başlığı teknik makalelerde içindekiler listesine de girer
export const Section = ({ id, title, children }) => (
  <section>
    <h2 id={id}>{title}</h2>
    {children}
  </section>
);

export const Table = ({ head, rows }) => (
  <div className="table-scroll">
    <table>
      <thead><tr>{head.map((cell) => <th key={cell}>{cell}</th>)}</tr></thead>
      <tbody>
        {rows.map((row) => <tr key={row[0]}>{row.map((cell, index) => <td key={index}>{cell}</td>)}</tr>)}
      </tbody>
    </table>
  </div>
);

export const Figure = ({ src, alt, children }) => (
  <figure>
    <img src={src} alt={alt} loading="lazy" />
    <figcaption>{children}</figcaption>
  </figure>
);

// Kısa maddeler ızgarası
export const Points = ({ items }) => (
  <ul className={styles.points}>{items.map((item) => <li key={item}>{item}</li>)}</ul>
);

// "Bunu deneyin" kutusu
export const Callout = ({ title, text, to, linkText }) => (
  <aside className={styles.callout}>
    <div>
      <strong>{title}</strong>
      <p>{text}</p>
    </div>
    <Link to={to}>{linkText}</Link>
  </aside>
);

// Yazıların sonundaki Instagram daveti
const Follow = () => (
  <aside className={styles.callout}>
    <div>
      <strong>Kısa videoları Instagram'da</strong>
      <p>Otomobil teknolojisini eğlenceli videolarla anlatıyoruz.</p>
    </div>
    <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">Instagram'da takip et</a>
  </aside>
);

// Bütün yazıların ortak düzeni. Görünüm yazının audience değerinden gelir:
// rehber tek sütun ve tam genişlikte kapak, teknik ise içindekiler listesiyle iki sütun.
// html verilirse (Markdown yazılar) children yerine o basılır.
const Article = ({ page, html, children }) => {
  const { title, description, audience, image, card } = page;
  const isGuide = audience === 'rehber';
  const section = AUDIENCES[audience];
  const toc = page.toc ?? Children.toArray(children)
    .filter(({ type }) => type === Section)
    .map(({ props }) => props);

  const heading = (
    <div className={styles.heading}>
      <Link to={section.path}>{section.name}</Link>
      <h1>{title}</h1>
      <p>{description}</p>
      <time dateTime={card.date}>{formatDate(card.date)}</time>
    </div>
  );
  const cover = <img src={image} alt="" width="1600" height="1040" className={styles.cover} />;
  const content = html
    // HTML, build sırasında depodaki Markdown dosyasından üretilir
    ? <div className={styles.prose} dangerouslySetInnerHTML={{ __html: html }} />
    : <div className={styles.prose}>{children}</div>;

  if (isGuide) {
    return (
      <article className={styles.guide}>
        {cover}
        <div className={`container ${styles.column}`}>
          {heading}
          {content}
          <Follow />
        </div>
      </article>
    );
  }

  return (
    <article className={styles.technical}>
      <div className={styles.band}>
        <div className={`container ${styles.bandInner}`}>
          {heading}
          {cover}
        </div>
      </div>
      <div className={`container ${styles.body}`}>
        <nav aria-label="Makale içeriği" className={styles.toc}>
          <h2>Bu makalede</h2>
          {toc.map(({ id, title: name }) => <a key={id} href={`#${id}`}>{name}</a>)}
        </nav>
        <div>
          {content}
          <Follow />
        </div>
      </div>
    </article>
  );
};

export default Article;
