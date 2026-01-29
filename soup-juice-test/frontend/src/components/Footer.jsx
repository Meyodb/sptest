export const Footer = () => {
  return (
    <footer className="main-footer">
      <div className="footer-content">
        <div className="footer-column">
          <h4 className="footer-title">Soup & Juice et vous</h4>
          <ul className="footer-links">
            <li><a href="#">Nos recettes de saison</a></li>
            <li><a href="#">À l'ardoise cette semaine</a></li>
            <li><a href="#">Actualités</a></li>
            <li><a href="#">Nos engagements</a></li>
            <li><a href="#">Restaurants</a></li>
          </ul>
        </div>
        <div className="footer-column">
          <h4 className="footer-title">Support</h4>
          <ul className="footer-links">
            <li><a href="#">Recrutement</a></li>
            <li><a href="#">Livraison</a></li>
            <li><a href="#">Contact</a></li>
            <li><a href="#">Allergènes et informations nutritionnelles</a></li>
          </ul>
        </div>
        <div className="footer-column">
          <h4 className="footer-title">Suivez-nous</h4>
          <ul className="footer-links">
            <li>
              <a
                href="https://www.instagram.com/soupjuiceparis/?hl=fr"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-instagram-btn"
                aria-label="Suivez-nous sur Instagram"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  width="24"
                  height="24"
                  aria-hidden="true"
                >
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© Copyright 2025 Soup & Juice - Tous droits réservés</p>
        <div className="footer-legal">
          <a href="#/mentions-legales">Mentions légales</a>
          <span className="footer-separator">|</span>
          <a href="#/politique-confidentialite">Politique de confidentialité</a>
          <span className="footer-separator">|</span>
          <a href="#/politique-cookies">Politique de cookies</a>
          <span className="footer-separator">|</span>
          <a href="#/cgu">CGU</a>
        </div>
      </div>
    </footer>
  );
};
