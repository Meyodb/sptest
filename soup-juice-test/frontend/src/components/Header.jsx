import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import logoVert from "../assets/images/logo vert.png";

export const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  return (
    <header className="main-header">
      <nav className="main-nav">
        <div className="nav-left">
          <Link to="/" className="logo">
            <img src={logoVert} alt="Soup & Juice" />
          </Link>
        </div>
        <button 
          className={`mobile-menu-toggle ${mobileMenuOpen ? 'active' : ''}`}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setMobileMenuOpen(!mobileMenuOpen);
          }}
          aria-label="Menu"
          aria-expanded={mobileMenuOpen}
          type="button"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
        {mobileMenuOpen && (
          <div 
            className="mobile-overlay"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          ></div>
        )}
        <div 
          className={`nav-right ${mobileMenuOpen ? 'mobile-open' : ''}`}
          onClick={(e) => e.stopPropagation()}
        >
          <Link 
            to="/produits" 
            className="nav-link" 
            onClick={() => {
              setMobileMenuOpen(false);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
          >
            NOS PRODUITS
          </Link>
          <Link to="/restaurants" className="nav-link" onClick={() => setMobileMenuOpen(false)}>NOS RESTAURANTS</Link>
          <Link to="/adn" className="nav-link" onClick={() => setMobileMenuOpen(false)}>NOTRE ADN</Link>
          <Link to="/histoire" className="nav-link" onClick={() => setMobileMenuOpen(false)}>NOTRE HISTOIRE</Link>
          <Link to="/contact" className="nav-link" onClick={() => setMobileMenuOpen(false)}>CONTACT</Link>
          <button className="cta-header" onClick={() => setMobileMenuOpen(false)}>COMMANDER EN LIGNE</button>
        </div>
      </nav>
    </header>
  );
};
