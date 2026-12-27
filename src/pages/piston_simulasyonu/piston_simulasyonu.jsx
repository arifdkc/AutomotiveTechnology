import { Link } from 'react-router-dom';
import Engine from '../../components/engine/Engine';
import styles from './piston_simulasyonu.module.css';

const PistonSimulation = ({ page }) => (
  <div className={`container ${styles.page}`}>
    <h1>{page.title}</h1>
    <p>
      Krank açısını kaydırın, adım adım ilerleyin veya motoru çalıştırın. Pistonun ve supapların dört
      zaman boyunca nasıl hareket ettiğini <Link to="/blogs/otto">Otto motor makalesinde</Link> anlattık.
    </p>
    <Engine detailed />
  </div>
);

export default PistonSimulation;
