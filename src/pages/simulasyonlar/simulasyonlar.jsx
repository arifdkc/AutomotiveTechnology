import { Link } from 'react-router-dom';
import styles from '../blogs/blogs.module.css';
import { routes } from '../../content';

const simulations = routes.filter(({ path }) => path.startsWith('/simulasyonlar/'));

const Simulasyonlar = ({ page }) => (
    <>
        <section className={styles.head}>
            <div className="container">
                <h1>{page.title}</h1>
                <p>{page.description}</p>
            </div>
        </section>

        <div className={`container ${styles.body}`}>
            <div className={styles.grid}>
                {simulations.map(({ path, image, title, description }) => (
                    <article key={path}>
                        <Link to={path}>
                            <img src={image} alt="" width="1600" height="1040" />
                            <h2>{title}</h2>
                        </Link>
                        <p>{description}</p>
                    </article>
                ))}
            </div>
        </div>
    </>
);

export default Simulasyonlar;
