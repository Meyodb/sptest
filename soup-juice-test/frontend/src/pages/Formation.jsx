import { useNavigate } from "react-router-dom";
import { CodeProtection } from "../components/CodeProtection";
import { FORMATION_SECTIONS } from "./FormationSection";
import "./Formation.css";

export const Formation = () => {
  const navigate = useNavigate();

  const handleSectionClick = (sectionId) => {
    const section = FORMATION_SECTIONS.find(s => s.id === sectionId);
    // Rediriger vers la page de la section si elle a des cartes
    if (section && section.cards && section.cards.length > 0) {
      navigate(`/formation/${sectionId}`);
    }
  };

  return (
    <CodeProtection>
      <main className="formation-page">
        <div className="formation-container">
          <header className="formation-header">
            <h1>ESPACE DE FORMATION</h1>
          </header>

          <div className="formation-cards-grid">
            {FORMATION_SECTIONS.map((section) => (
              <div
                key={section.id}
                className="formation-section-card"
                onClick={() => handleSectionClick(section.id)}
                style={{ backgroundColor: section.bgColor }}
              >
                <div className="formation-card-overlay">
                  <h2 className="formation-card-title">{section.title}</h2>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </CodeProtection>
  );
};
