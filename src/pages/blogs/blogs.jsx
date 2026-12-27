import { useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './blogs.module.css';
import { blogPosts } from '../../content';
import { CATEGORIES, formatDate } from '../../content/blogMeta';
import { normalize } from '../../content/glossary';

// /blogs bütün yazıları, /rehber ve /teknik yalnızca kendi yazılarını listeler
const Blogs = ({ page }) => {
    const [category, setCategory] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');

    const posts = page.audience ? blogPosts.filter((post) => post.audience === page.audience) : blogPosts;
    const categories = Object.keys(CATEGORIES).filter((id) => posts.some((post) => post.category === id));
    const query = normalize(searchTerm.trim());
    const results = posts.filter((post) =>
        (category === 'all' || post.category === category) && normalize(`${post.title} ${post.excerpt}`).includes(query));

    return (
        <>
            <section className={styles.head}>
                <div className="container">
                    <h1>{page.title}</h1>
                    <p>{page.description}</p>
                </div>
            </section>

            <div className={`container ${styles.body}`}>
                <div className={styles.filters}>
                    <div className={styles.categories} role="group" aria-label="Yazı türü">
                        {['all', ...categories].map((id) => (
                            <button key={id} type="button" aria-pressed={category === id} onClick={() => setCategory(id)}>
                                {CATEGORIES[id] ?? 'Tümü'}
                            </button>
                        ))}
                    </div>
                    <input
                        type="search"
                        aria-label="Yazılarda ara"
                        placeholder="Yazılarda ara"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <div className={styles.grid}>
                    {results.map(({ link, image, title, excerpt, category: type, date }, index) => (
                        <article key={link}>
                            <Link to={link}>
                                <img src={image} alt="" width="1600" height="1040" loading={index < 3 ? 'eager' : 'lazy'} />
                                <h2>{title}</h2>
                            </Link>
                            <p>{excerpt}</p>
                            <p className={styles.meta}>{CATEGORIES[type]}, <time dateTime={date}>{formatDate(date)}</time></p>
                        </article>
                    ))}
                </div>
                {results.length === 0 && <p>Aradığınız kriterlere uygun yazı bulunamadı.</p>}
            </div>
        </>
    );
};

export default Blogs;
