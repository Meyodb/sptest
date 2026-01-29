import { AnimatedSection, AnimatedItem } from "../components/AnimatedSection";

export const Histoire = () => {
  return (
    <main>
      <AnimatedSection id="histoire" animation="fadeInUp" className="content-section history-section">
        <div className="section-header">
          <AnimatedItem animation="fadeInUp" delay={100}>
            <h2 className="section-title">Notre Histoire</h2>
          </AnimatedItem>
          <AnimatedItem animation="fadeInUp" delay={200}>
            <div className="section-separator"></div>
          </AnimatedItem>
        </div>
        
        <div className="history-content">
          <AnimatedItem animation="fadeInLeft" delay={100} className="history-text">
            <h3 className="history-subtitle">Une aventure née d'une passion</h3>
            <p className="history-paragraph">
              Soup & Juice est né d'une simple idée : rendre accessible à tous une alimentation 
              saine, savoureuse et respectueuse de l'environnement. Fondée en 2020, notre entreprise 
              a grandi avec la conviction que bien manger ne doit pas être un luxe.
            </p>
            <p className="history-paragraph">
              Aujourd'hui, nous sommes fiers de proposer une gamme complète de soupes et de jus 
              pressés à froid, préparés avec soin dans nos cuisines. Chaque recette est le fruit 
              d'un travail d'équipe passionné, alliant créativité culinaire et exigence nutritionnelle.
            </p>
            <a href="#histoire" className="history-link">En savoir plus sur notre histoire</a>
          </AnimatedItem>
          <AnimatedItem animation="fadeInRight" delay={200} className="history-stats">
            <div className="stat-item">
              <div className="stat-number">5</div>
              <div className="stat-label">Années d'expérience</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">12</div>
              <div className="stat-label">Points de vente</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">50+</div>
              <div className="stat-label">Recettes uniques</div>
            </div>
          </AnimatedItem>
        </div>
      </AnimatedSection>
    </main>
  );
};
