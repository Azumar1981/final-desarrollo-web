import React from 'react';
import styles from './Navbar.module.css';

export default function Navbar() {
  return (
    <nav className={`navbar navbar-expand-lg ${styles.navbarBgCustom}`}>
      <div className="container-fluid">
        <a className="navbar-brand text-light" href="#">
          TechStoreAzu
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNavAltMarkup"
          aria-controls="navbarNavAltMarkup"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
          {/* El div con el formulario de búsqueda */}
          <div className="d-flex mx-auto">
            <form className="d-flex" role="search">
              <input
                className="form-control me-2"
                type="search"
                placeholder="Buscar"
                aria-label="Search"
              />
              <button className="btn btn-outline-success" type="submit">
                Buscar
              </button>
            </form>
          </div>
          {/* Aquí se agregaron las clases 'ms-auto' para mover a la derecha el resto de los elementos */}
          <div className="navbar-nav ms-auto">
            <a
              className={`nav-link active ${styles.navLinkCustom} text-light`}
              href="/"
            >
              Inicio
            </a>
            <a className={`nav-link ${styles.navLinkCustom} text-light`} href="productos">
              Productos
            </a>
            <a className={`nav-link ${styles.navLinkCustom} text-light`} href="detalle">
              Detalle
            </a>
            <a className={`nav-link ${styles.navLinkCustom} text-light`} href="formulario">
              Contacto
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}