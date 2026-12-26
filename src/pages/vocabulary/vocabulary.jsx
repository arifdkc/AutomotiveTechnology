import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import style from './vocabulary.module.css';
import { ALPHABET, CATEGORIES, SOURCES, TERMS, firstLetter, searchTerms } from '../../content/glossary';

const termById = new Map(TERMS.map((term) => [term.id, term]));

const TermCard = ({ term, showCategory, onOpenRelated }) => {
  const source = SOURCES[term.source];

  return (
    <article id={term.id} className={style.card}>
      <div className={style.cardHeader}>
        <h3 className={style.termTr}>{term.tr}</h3>
        {term.abbr && <span className={style.abbr}>{term.abbr}</span>}
      </div>
      <p className={style.termEn} lang="en">{term.en}</p>
      <p className={style.termDesc}>{term.desc}</p>
      {showCategory && <p className={style.categoryTag}>{term.categoryName}</p>}

      <details className={style.details}>
        <summary>Teknik detay</summary>
        <p>{term.detail}</p>

        {term.link && (
          <p><a href={term.link.to} className={style.textLink}>{term.link.label}</a></p>
        )}

        {term.related?.length > 0 && (
          <div className={style.related}>
            <span>İlgili terimler:</span>
            {term.related.map((id) => (
              <Link key={id} to={`#${id}`} onClick={onOpenRelated} className={style.relatedLink}>
                {termById.get(id).tr}
              </Link>
            ))}
          </div>
        )}

        <p className={style.source}>
          Kaynak: <a href={source.url} target="_blank" rel="noopener noreferrer" className={style.textLink}>{source.title}</a>
        </p>
      </details>
    </article>
  );
};

const Vocabulary = () => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [letter, setLetter] = useState(null);
  const { hash, key } = useLocation();

  // /vocabulary#abs adresi ilgili terimi açar ve ekrana getirir
  useEffect(() => {
    const card = hash && document.getElementById(decodeURIComponent(hash.slice(1)));
    if (!card) return;
    const details = card.querySelector('details');
    if (details) details.open = true;
    card.scrollIntoView({ block: 'start' });
  }, [hash, key]);

  const clearFilters = () => {
    setQuery('');
    setCategory('all');
    setLetter(null);
  };

  const results = searchTerms(query).filter((term) =>
    (category === 'all' || term.category === category) && (!letter || firstLetter(term) === letter));

  // Arama ve harf seçiminde tek liste, diğer durumda kategori başlıklarıyla göster
  const isFlat = query.trim() !== '' || letter !== null;
  const isFiltered = isFlat || category !== 'all';

  const renderCards = (terms) => (
    <div className={style.grid}>
      {terms.map((term) => (
        <TermCard key={term.id} term={term} showCategory={isFlat} onOpenRelated={clearFilters} />
      ))}
    </div>
  );

  return (
    <div className={style.vocabularyPage}>
      <section className={style.hero}>
        <h1>Teknoloji Sözlüğü</h1>
        <p>{CATEGORIES.length} kategoride {TERMS.length} otomotiv terimi: kısa açıklama, teknik detay ve kaynağıyla.</p>

        <div className={style.searchBox}>
          <i className="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
          <input
            type="search"
            aria-label="Sözlükte ara"
            placeholder="Terim ara: krank, ABS, torque..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </section>

      <div className="container">
        <div className={style.categories} role="group" aria-label="Kategoriler">
          {[{ id: 'all', name: 'Tümü', icon: 'fa-layer-group', terms: TERMS }, ...CATEGORIES].map(({ id, name, icon, terms }) => (
            <button
              key={id}
              type="button"
              className={style.categoryBtn}
              aria-pressed={category === id}
              onClick={() => setCategory(id)}
            >
              <i className={`fa-solid ${icon}`} aria-hidden="true"></i>
              {name}
              <span className={style.count}>{terms.length}</span>
            </button>
          ))}
        </div>

        <div className={style.letters} role="group" aria-label="Harfe göre">
          {ALPHABET.map((item) => (
            <button
              key={item}
              type="button"
              className={style.letterBtn}
              aria-pressed={letter === item}
              onClick={() => setLetter(letter === item ? null : item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className={style.status}>
          <p role="status">{isFiltered ? `${results.length} terim bulundu` : `${TERMS.length} terim listeleniyor`}</p>
          {isFiltered && (
            <button type="button" className={style.clearBtn} onClick={clearFilters}>Filtreleri temizle</button>
          )}
        </div>

        {results.length === 0 && (
          <p className={style.noResult}>Aradığınız terim bulunamadı. Başka bir yazımla veya İngilizce adıyla deneyin.</p>
        )}

        {isFlat ? renderCards(results) : CATEGORIES
          .filter(({ id }) => category === 'all' || category === id)
          .map(({ id, name, icon, summary }) => (
            <section key={id} className={style.group} aria-labelledby={`kategori-${id}`}>
              <h2 id={`kategori-${id}`}><i className={`fa-solid ${icon}`} aria-hidden="true"></i> {name}</h2>
              <p className={style.groupSummary}>{summary}</p>
              {renderCards(results.filter((term) => term.category === id))}
            </section>
          ))}
      </div>
    </div>
  );
};

export default Vocabulary;
