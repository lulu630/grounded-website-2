function Footer() {
  return (
    <footer className="footer" id="kontakt">
      <div className="footer__info">
        <a className="footer__logo" href="#home">Grounded</a>

        <nav className="footer__nav" aria-label="Utforsk">
          <ul className="footer__links">
            <li>
              <a href="#" onClick={(event) => event.preventDefault()}>Tjenester</a>
            </li>
            <li>
              <a href="#" onClick={(event) => event.preventDefault()}>For bedrifter</a>
            </li>
            <li>
              <a href="#" onClick={(event) => event.preventDefault()}>Om Grounded</a>
            </li>
            <li>
              <a href="#" onClick={(event) => event.preventDefault()}>Kontakt</a>
            </li>
          </ul>
        </nav>

        <a className="footer__email" href="mailto:maria.k@grounded.no">
          maria.k@grounded.no
        </a>
      </div>

      <div className="footer__bottom">
        <p>© {new Date().getFullYear()} Grounded</p>

        <nav className="footer__legal" aria-label="Juridisk informasjon">
          <a href="#" onClick={(event) => event.preventDefault()}>Personvern</a>
          <a href="#" onClick={(event) => event.preventDefault()}>Cookies</a>
        </nav>
      </div>
    </footer>
  );
}

export default Footer;
