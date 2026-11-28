import styles from './Header.module.css';
import logoFoll from '../../assets/logo-foll.svg';

const FOLL_FRONTEND_URL = 'https://foll-kong-nznacxnfgq-uc.a.run.app';

const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <img src={logoFoll} alt="Foll Logo" className={styles.logoImage} />
          <span className={styles.logoText}>Foll</span>
        </div>

        <nav className={styles.nav}>
          <ul className={styles.navLinks}>
            <li><a href="#video">Video</a></li>
            <li><a href="#integrantes">Conócenos</a></li>
            <li><a href="#proteccion-integral">Funcionalidades</a></li>
            <li><a href="#how-it-works">Cómo funciona</a></li>
            <li><a href="#testimonials">Testimonios</a></li>
            <li><a href="#pricing">Precios</a></li>
          </ul>
        </nav>

        <div className={styles.actions}>
          <a href={`${FOLL_FRONTEND_URL}/login`} target="_blank" rel="noopener noreferrer">
            <button className={styles.loginBtn}>Iniciar Sesión</button>
          </a>
          <a href={`${FOLL_FRONTEND_URL}/register`} target="_blank" rel="noopener noreferrer">
            <button className={styles.registerBtn}>Registrarse</button>
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
