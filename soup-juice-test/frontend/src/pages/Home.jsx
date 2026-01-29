import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatedSection, AnimatedItem } from "../components/AnimatedSection";
import videoAccueil from "../assets/videos/Video_accueil.MP4";
// Photos accueil - bande défilante
import photoAccueil1 from "../assets/images/photo accueil/2fa71015-9df5-415c-85c0-f8fdab36809a.jpeg";
import photoAccueil2 from "../assets/images/photo accueil/IMG_0462.jpeg";
import photoAccueil3 from "../assets/images/photo accueil/Photoroom_20260123_121604.jpg";

const photosAccueil = [photoAccueil1, photoAccueil2, photoAccueil3];

export const Home = () => {
  const [email, setEmail] = useState("");
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;

    try {
      // Envoyer l'email au backend
      // En prod (build servi par le même serveur), API en relatif ; en dev ou tunnel, URL configurable
      const apiBase = import.meta.env.VITE_API_URL !== undefined
        ? import.meta.env.VITE_API_URL
        : (import.meta.env.DEV ? "http://localhost:4000" : "");
      const response = await fetch(`${apiBase}/api/newsletter/subscribe`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setNewsletterSubmitted(true);
        setEmail("");
        // Réinitialiser le message après 5 secondes
        setTimeout(() => setNewsletterSubmitted(false), 5000);
      } else {
        alert(data.message || "Une erreur est survenue. Veuillez réessayer.");
      }
    } catch (error) {
      console.error("Erreur lors de l'inscription:", error);
      alert("Erreur de connexion au serveur. Veuillez réessayer plus tard.");
    }
  };

  return (
    <main>
      {/* Hero Section - Style Cojean */}
      <section className="hero-section">
        <video 
          className="hero-video" 
          autoPlay 
          loop 
          muted 
          playsInline 
          preload="auto"
        >
          <source src={videoAccueil} type="video/mp4" />
        </video>
        <div className="hero-fog hero-fog-top" aria-hidden="true" />
        <div className="hero-fog hero-fog-bottom" aria-hidden="true" />
        <div className="hero-content">
          <h1 className="hero-title">Food, the feel-good way</h1>
          <Link to="/produits" className="cta-hero">Voir nos produits</Link>
        </div>
      </section>

      {/* Bande défilante photos accueil - gauche → droite (sans effet fondu) */}
      <section className="marquee-photos-section" aria-label="Galerie photos">
        <div className="marquee-photos-track">
          <div className="marquee-photos-inner">
            {[...photosAccueil, ...photosAccueil].map((src, i) => (
              <div key={i} className="marquee-photos-item">
                <img src={src} alt="" className="marquee-photos-img" loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sections Newsletter et Rejoignez-nous */}
      <AnimatedSection id="sections-duo" animation="fadeInUp" className="sections-duo-wrapper">
        <div className="sections-duo-container">
          {/* Section Newsletter */}
          <div className="newsletter-container">
            <div className="newsletter-card">
              <AnimatedItem animation="fadeInUp" delay={100}>
                <h2 className="newsletter-title">Restez informé</h2>
              </AnimatedItem>
              <AnimatedItem animation="fadeInUp" delay={200}>
                <div className="newsletter-separator"></div>
              </AnimatedItem>
              <AnimatedItem animation="fadeInUp" delay={300}>
                <p className="newsletter-subtitle">
                  Recevez nos dernières actualités, nouveautés produits et offres exclusives directement dans votre boîte mail
                </p>
              </AnimatedItem>
              <AnimatedItem animation="fadeInUp" delay={400}>
                <form onSubmit={handleNewsletterSubmit} className="newsletter-form">
                  <input
                    type="email"
                    className="newsletter-input"
                    placeholder="Votre adresse email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <button type="submit" className="newsletter-btn">
                    S'inscrire
                  </button>
                </form>
              {newsletterSubmitted && (
                <p style={{ color: "var(--green)", marginTop: "12px", fontSize: "14px", fontWeight: "500" }}>
                  ✓ Merci pour votre inscription !
                </p>
              )}
                <p className="newsletter-disclaimer">
                  En vous inscrivant, vous acceptez de recevoir nos communications. 
                  Vous pouvez vous désinscrire à tout moment.
                </p>
              </AnimatedItem>
            </div>
          </div>

          {/* Section Rejoignez-nous */}
          <div className="join-container">
            <div className="join-card">
              <AnimatedItem animation="fadeInUp" delay={100}>
                <h2 className="join-title">Rejoindre l'aventure Soup & Juice</h2>
              </AnimatedItem>
              <AnimatedItem animation="fadeInUp" delay={200}>
                <div className="join-separator"></div>
              </AnimatedItem>
              <AnimatedItem animation="fadeInUp" delay={300}>
                <p className="join-description">
                  Vous souhaitez faire partie de l'aventure Soup & Juice ? 
                  Rejoignez notre équipe passionnée et contribuez à notre mission de rendre 
                  l'alimentation saine accessible à tous.
                </p>
              </AnimatedItem>
              <AnimatedItem animation="fadeInUp" delay={400}>
                <Link to="/contact" className="join-button">
                  Rejoignez-nous
                </Link>
              </AnimatedItem>
            </div>
          </div>
        </div>
      </AnimatedSection>
    </main>
  );
};
