import styles from './CallToAction.module.css';

const CallToAction = () => {
  return (
    <section className={styles.section} id="pricing">
      <div className={styles.container}>
        <div className={styles.card}>
          <h2 className={styles.title}>Comienza tu prueba gratuita</h2>
          <p className={styles.subtitle}>
            Sé parte de las primeras 500 familias que buscamos acompañar con Foll. Protege a quienes más quieres, sin compromiso de permanencia.
          </p>
          
          <button className={styles.ctaButton}>
            Prueba Gratis 14 Días
          </button>
          
          <p className={styles.footerText}>
            Luego desde S/ 39.90 al mes
          </p>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
