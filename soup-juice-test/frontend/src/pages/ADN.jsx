import { AnimatedSection, AnimatedItem } from "../components/AnimatedSection";

export const ADN = () => {
  return (
    <main>
      <AnimatedSection id="adn" animation="fadeInUp" className="content-section adn-section">
        <div className="section-header">
          <AnimatedItem animation="fadeInUp" delay={100}>
            <h2 className="section-title">Notre ADN</h2>
          </AnimatedItem>
          <AnimatedItem animation="fadeInUp" delay={200}>
            <div className="section-separator"></div>
          </AnimatedItem>
          <AnimatedItem animation="fadeInUp" delay={300}>
            <p className="section-subtitle">Les valeurs qui nous animent</p>
          </AnimatedItem>
        </div>
        
        <div className="values-grid">
          <AnimatedItem animation="fadeInUp" delay={100}>
            <div className="value-card">
              <div className="value-icon">🌿</div>
              <h3 className="value-title">Fraîcheur</h3>
              <p className="value-description">
                Des produits préparés quotidiennement avec des ingrédients de saison, 
                sélectionnés pour leur qualité et leur goût.
              </p>
            </div>
          </AnimatedItem>
          
          <AnimatedItem animation="fadeInUp" delay={200}>
            <div className="value-card">
              <div className="value-icon">📍</div>
              <h3 className="value-title">Local</h3>
              <p className="value-description">
                Un engagement fort envers les producteurs locaux pour soutenir 
                l'économie de proximité et réduire notre empreinte carbone.
              </p>
            </div>
          </AnimatedItem>
          
          <AnimatedItem animation="fadeInUp" delay={300}>
            <div className="value-card">
              <div className="value-icon">⚖️</div>
              <h3 className="value-title">Équilibre</h3>
              <p className="value-description">
                Des recettes pensées pour allier plaisir et bien-être, 
                sans compromis sur le goût ni sur la nutrition.
              </p>
            </div>
          </AnimatedItem>
          
          <AnimatedItem animation="fadeInUp" delay={400}>
            <div className="value-card">
              <div className="value-icon">👁️</div>
              <h3 className="value-title">Transparence</h3>
              <p className="value-description">
                Une traçabilité complète de nos ingrédients et une information 
                claire sur l'origine et la composition de nos produits.
              </p>
            </div>
          </AnimatedItem>
        </div>
      </AnimatedSection>
    </main>
  );
};
