import React from 'react';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footerContainer}>
      <div className={styles.footerContent}>
        
        {/* Columna "Tu Compañía" */}
        <div className={styles.column}>
          <h2 className={styles.columnTitle}>TU COMPAÑÍA</h2>
          <p className={styles.description}>
            Una breve descripción de tu empresa para darle un
            poco de contexto al visitante.
          </p>
        </div>

        {/* Columna "Enlaces Rápidos" */}
        <div className={styles.column}>
          <h2 className={styles.columnTitle}>ENLACES RÁPIDOS</h2>
          <ul className={styles.linkList}>
            <li><a href="#inicio">Inicio</a></li>
            <li><a href="#about">Sobre Nosotros</a></li>
            <li><a href="#services">Servicios</a></li>
            <li><a href="#contact">Contacto</a></li>
            <li><a href="#privacy">Política de Privacidad</a></li>
          </ul>
        </div>

        {/* Columna "Síguenos" */}
        <div className={styles.column}>
          <h2 className={styles.columnTitle}>SÍGUENOS</h2>
          <div className={styles.socialIcons}>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className={styles.socialIconLink}>
              <i className="fa-brands fa-facebook-f"></i>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className={styles.socialIconLink}>
              <i className="fa-brands fa-twitter"></i> {/* Cambiado a 'twitter' para el ícono de X */}
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className={styles.socialIconLink}>
              <i className="fa-brands fa-instagram"></i>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className={styles.socialIconLink}>
              <i className="fa-brands fa-linkedin-in"></i>
            </a>
          </div>
        </div>
      </div>

      <div className={styles.footerBottom}>
        <p>© 2025 Tu Compañía | Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}