import React, { useState } from 'react';
import styles from './blogs.module.css';
import { blogPosts } from '../../content';
import { CATEGORIES, formatDate } from '../../content/blogMeta';

const Blogs = () => {
    const [activeFilter, setActiveFilter] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');

    const filteredPosts = blogPosts.filter(post => {
        const matchesFilter = activeFilter === 'all' || post.category === activeFilter;
        const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    return (
        <div className={styles.blogsPage}>
            {/* Hero Section */}
            <section className={styles.hero}>
                <div className="container">
                    <h1>Otomotiv Teknolojileri Blog</h1>
                    <p>Elektrikli araçlar, otonom sürüş, bağlantılı araç teknolojileri ve daha fazlası hakkında güncel bilgiler ve analizler.</p>
                </div>
            </section>

            {/* Main Content */}
            <main className="container">
                {/* Filters */}
                <div className={styles.filters} >
                    <div className={styles.filterCategories}>
                        <button
                            className={`${styles.filterBtn} ${activeFilter === 'all' ? styles.active : ''}`}
                            onClick={() => setActiveFilter('all')}
                        >
                            Tümü
                        </button>
                        <button
                            className={`${styles.filterBtn} ${activeFilter === 'nedir' ? styles.active : ''}`}
                            onClick={() => setActiveFilter('nedir')}
                        >
                            Nedir
                        </button>
                        <button
                            className={`${styles.filterBtn} ${activeFilter === 'karşılaştırma' ? styles.active : ''}`}
                            onClick={() => setActiveFilter('karşılaştırma')}
                        >
                            Karşılaştırma
                        </button>
                        <button
                            className={`${styles.filterBtn} ${activeFilter === 'haber' ? styles.active : ''}`}
                            onClick={() => setActiveFilter('haber')}
                        >
                            Haberler
                        </button>
                        <button
                            className={`${styles.filterBtn} ${activeFilter === 'rehber' ? styles.active : ''}`}
                            onClick={() => setActiveFilter('rehber')}
                        >
                            Rehber
                        </button>
                    </div>

                    <div className={styles.searchBox}>
                        <i className={`fas fa-search ${styles.searchIcon}`}></i>
                        <input
                            type="text"
                            placeholder="Blog ara..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                {/* Blog Grid */}
                <div className={styles.blogGrid}>
                    {filteredPosts.length > 0 ? (
                        filteredPosts.map((post, index) => (
                            <article key={post.link} className={styles.blogCard}>
                                <img loading={index < 3 ? 'eager' : 'lazy'} src={post.image} alt={post.title} className={styles.cardImg} />
                                <div className={styles.cardContent}>
                                    <span className={styles.cardCategory}>{CATEGORIES[post.category]}</span>
                                    <h3 className={styles.cardTitle}>{post.title}</h3>
                                    <p className={styles.cardExcerpt}>{post.excerpt}</p>
                                    <div className={styles.cardMeta}>
                                        <span className={styles.cardDate}><i className="far fa-calendar-alt"></i> {formatDate(post.date)}</span>
                                        <a href={post.link} className={styles.readMore}>Devamını Oku <i className="fas fa-arrow-right"></i></a>
                                    </div>
                                </div>
                            </article>
                        ))
                    ) : (
                        <p style={{ textAlign: 'center', gridColumn: '1/-1', color: 'var(--text-muted)' }}>
                            Aradığınız kriterlere uygun yazı bulunamadı.
                        </p>
                    )}
                </div>


            </main>
        </div>
    );
};

export default Blogs;