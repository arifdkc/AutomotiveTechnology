import { Link } from 'react-router-dom';
import styles from './404.module.css';

const NotFound = () => (
    <div className={`container ${styles.page}`}>
        <p className={styles.code}>404</p>
        <h1>Rotanızı mı kaybettiniz?</h1>
        <p className={styles.description}>
            Aradığınız sayfa garajımızda bulunamadı. Silinmiş, taşınmış veya hiç var olmamış olabilir.
        </p>
        <Link to="/" className="btn btn-primary">Ana Sayfaya Dön</Link>
    </div>
);

export default NotFound;
