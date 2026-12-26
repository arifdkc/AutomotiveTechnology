import React from 'react';
import styles from './BlogPost.module.css';
import { CATEGORIES, formatDate } from '../../content/blogMeta';

// src/content/blogs altındaki Markdown yazıların ortak sayfası
const BlogPost = ({ page }) => {
    const { title, description, image, html, card } = page;

    return (
        <article className={styles.blogPost}>
            <div className="container">
                <div className={styles.header}>
                    <span className={styles.category}>{CATEGORIES[card.category]}</span>
                    <h1>{title}</h1>
                    <p className={styles.description}>{description}</p>
                    <time className={styles.date} dateTime={card.date}>{formatDate(card.date)}</time>
                </div>

                <img src={image} alt="" className={styles.cover} />

                {/* HTML, build sırasında depodaki Markdown dosyasından üretilir */}
                <div className={styles.content} dangerouslySetInnerHTML={{ __html: html }} />
            </div>
        </article>
    );
};

export default BlogPost;
