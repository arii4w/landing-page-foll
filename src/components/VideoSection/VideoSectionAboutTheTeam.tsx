import { Play } from 'lucide-react';
import styles from './VideoSection.module.css';

const VideoSectionAboutTheTeam = () => {
  return (
    <section className={styles.section} id="integrantes">
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.badge}>
            <Play size={14} fill="currentColor" />
            <span>Equipo</span>
          </div>
          <h2 className={styles.title}>Conoce a nuestro equipo</h2>
          <p className={styles.subtitle}>
            Somos un equipo de estudiantes de Ingeniería de Software de la UPC que buscamos romper la barrera de la vulnerabilidad de un grupo de personas, transformando la tecnología en una herramienta del día a día.
          </p>
        </div>

        <div className={styles.videoWrapper}>
          <div className={styles.videoContainer}>
            <iframe
              src="https://www.youtube.com/embed/uYdleAcPTwQ"
              title="Foll - Video About the team"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className={styles.iframe}
            ></iframe>
          </div>
        </div>

      </div>
    </section>
  );
};

export default VideoSectionAboutTheTeam;
