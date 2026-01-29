import { useState, useEffect } from "react";

const TRAINING_CODE = "SOUP2024"; // Code d'accès à l'espace de formation
const STORAGE_KEY = "training_access_granted";

export const CodeProtection = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Vérifier si l'accès a déjà été accordé (dans cette session ou précédente)
    const accessGranted = localStorage.getItem(STORAGE_KEY);
    if (accessGranted === "true") {
      setIsAuthenticated(true);
    }
    setIsLoading(false);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (code.trim() === TRAINING_CODE) {
      localStorage.setItem(STORAGE_KEY, "true");
      setIsAuthenticated(true);
    } else {
      setError("Code incorrect. Veuillez réessayer.");
      setCode("");
    }
  };

  if (isLoading) {
    return (
      <div className="code-protection-container">
        <div className="code-protection-loader">Chargement...</div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="code-protection-container">
        <div className="code-protection-box">
          <div className="code-protection-header">
            <h2>Espace de Formation</h2>
            <p>Accès réservé aux employés</p>
          </div>
          <form onSubmit={handleSubmit} className="code-protection-form">
            <div className="code-input-group">
              <label htmlFor="code">Code d'accès</label>
              <input
                id="code"
                type="password"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Entrez le code"
                className={error ? "error" : ""}
                autoFocus
              />
              {error && <span className="error-message">{error}</span>}
            </div>
            <button type="submit" className="code-submit-btn">
              Accéder à la formation
            </button>
          </form>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};
