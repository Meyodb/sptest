import { useState } from "react";
import "./Contact.css";
import { AnimatedSection, AnimatedItem } from "../components/AnimatedSection";

export const Contact = () => {
  const [formData, setFormData] = useState({
    sujet: "",
    nom: "",
    prenom: "",
    email: "",
    telephone: "",
    entreprise: "",
    fonction: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Effacer l'erreur du champ modifié
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.sujet) {
      newErrors.sujet = "Veuillez sélectionner un sujet";
    }

    if (!formData.nom.trim()) {
      newErrors.nom = "Le nom est requis";
    }

    if (!formData.prenom.trim()) {
      newErrors.prenom = "Le prénom est requis";
    }

    if (!formData.email.trim()) {
      newErrors.email = "L'email est requis";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "L'email n'est pas valide";
    }

    if (!formData.telephone.trim()) {
      newErrors.telephone = "Le téléphone est requis";
    }

    // Champs spécifiques selon le sujet
    if (formData.sujet === "pro" && !formData.entreprise.trim()) {
      newErrors.entreprise = "Le nom de l'entreprise est requis";
    }

    if (formData.sujet === "pro" && !formData.fonction.trim()) {
      newErrors.fonction = "La fonction est requise";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Le message est requis";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Le message doit contenir au moins 10 caractères";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Ici vous pouvez ajouter l'appel API pour envoyer le formulaire
      // await fetch('/api/contact', { method: 'POST', body: JSON.stringify(formData) });
      
      // Simulation d'envoi
      await new Promise((resolve) => setTimeout(resolve, 1000));

      setSubmitSuccess(true);
      setFormData({
        sujet: "",
        nom: "",
        prenom: "",
        email: "",
        telephone: "",
        entreprise: "",
        fonction: "",
        message: "",
      });

      // Réinitialiser le message de succès après 5 secondes
      setTimeout(() => {
        setSubmitSuccess(false);
      }, 5000);
    } catch (error) {
      console.error("Erreur lors de l'envoi:", error);
      alert("Une erreur est survenue. Veuillez réessayer.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="contact-page">
      <section className="contact-hero">
        <div className="contact-hero-content">
          <AnimatedItem>
            <h1 className="contact-title">Contactez-nous</h1>
          </AnimatedItem>
          <AnimatedItem delay={200}>
            <p className="contact-subtitle">
              Nous sommes à votre écoute pour répondre à toutes vos questions
            </p>
          </AnimatedItem>
        </div>
      </section>

      <div className="content-section contact-section">
        <AnimatedSection>
          <div className="contact-container">
            <div className="contact-form-wrapper">
              <form onSubmit={handleSubmit} className="contact-form">
                <AnimatedItem>
                  <div className="form-group">
                    <label htmlFor="sujet" className="form-label">
                      Sujet de votre demande <span className="required">*</span>
                    </label>
                    <select
                      id="sujet"
                      name="sujet"
                      value={formData.sujet}
                      onChange={handleChange}
                      className={`form-select ${errors.sujet ? "error" : ""}`}
                    >
                      <option value="">Sélectionnez un sujet</option>
                      <option value="pro">Contact Professionnel</option>
                      <option value="recrutement">Recrutement</option>
                      <option value="autre">Autre demande</option>
                    </select>
                    {errors.sujet && (
                      <span className="error-message">{errors.sujet}</span>
                    )}
                  </div>
                </AnimatedItem>

                <div className="form-row">
                  <AnimatedItem>
                    <div className="form-group">
                      <label htmlFor="nom" className="form-label">
                        Nom <span className="required">*</span>
                      </label>
                      <input
                        type="text"
                        id="nom"
                        name="nom"
                        value={formData.nom}
                        onChange={handleChange}
                        className={`form-input ${errors.nom ? "error" : ""}`}
                        placeholder="Votre nom"
                      />
                      {errors.nom && (
                        <span className="error-message">{errors.nom}</span>
                      )}
                    </div>
                  </AnimatedItem>

                  <AnimatedItem>
                    <div className="form-group">
                      <label htmlFor="prenom" className="form-label">
                        Prénom <span className="required">*</span>
                      </label>
                      <input
                        type="text"
                        id="prenom"
                        name="prenom"
                        value={formData.prenom}
                        onChange={handleChange}
                        className={`form-input ${errors.prenom ? "error" : ""}`}
                        placeholder="Votre prénom"
                      />
                      {errors.prenom && (
                        <span className="error-message">{errors.prenom}</span>
                      )}
                    </div>
                  </AnimatedItem>
                </div>

                <div className="form-row">
                  <AnimatedItem>
                    <div className="form-group">
                      <label htmlFor="email" className="form-label">
                        Email <span className="required">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={`form-input ${errors.email ? "error" : ""}`}
                        placeholder="votre.email@exemple.com"
                      />
                      {errors.email && (
                        <span className="error-message">{errors.email}</span>
                      )}
                    </div>
                  </AnimatedItem>

                  <AnimatedItem>
                    <div className="form-group">
                      <label htmlFor="telephone" className="form-label">
                        Téléphone <span className="required">*</span>
                      </label>
                      <input
                        type="tel"
                        id="telephone"
                        name="telephone"
                        value={formData.telephone}
                        onChange={handleChange}
                        className={`form-input ${errors.telephone ? "error" : ""}`}
                        placeholder="06 12 34 56 78"
                      />
                      {errors.telephone && (
                        <span className="error-message">{errors.telephone}</span>
                      )}
                    </div>
                  </AnimatedItem>
                </div>

                {formData.sujet === "pro" && (
                  <AnimatedItem>
                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="entreprise" className="form-label">
                          Entreprise <span className="required">*</span>
                        </label>
                        <input
                          type="text"
                          id="entreprise"
                          name="entreprise"
                          value={formData.entreprise}
                          onChange={handleChange}
                          className={`form-input ${errors.entreprise ? "error" : ""}`}
                          placeholder="Nom de votre entreprise"
                        />
                        {errors.entreprise && (
                          <span className="error-message">{errors.entreprise}</span>
                        )}
                      </div>

                      <div className="form-group">
                        <label htmlFor="fonction" className="form-label">
                          Fonction <span className="required">*</span>
                        </label>
                        <input
                          type="text"
                          id="fonction"
                          name="fonction"
                          value={formData.fonction}
                          onChange={handleChange}
                          className={`form-input ${errors.fonction ? "error" : ""}`}
                          placeholder="Votre fonction"
                        />
                        {errors.fonction && (
                          <span className="error-message">{errors.fonction}</span>
                        )}
                      </div>
                    </div>
                  </AnimatedItem>
                )}

                <AnimatedItem>
                  <div className="form-group">
                    <label htmlFor="message" className="form-label">
                      Message <span className="required">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      className={`form-textarea ${errors.message ? "error" : ""}`}
                      placeholder="Votre message..."
                      rows="6"
                    ></textarea>
                    {errors.message && (
                      <span className="error-message">{errors.message}</span>
                    )}
                  </div>
                </AnimatedItem>

                <AnimatedItem>
                  <button
                    type="submit"
                    className="submit-button"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Envoi en cours..." : "Envoyer le message"}
                  </button>
                </AnimatedItem>

                {submitSuccess && (
                  <div className="success-message">
                    <p>✓ Votre message a été envoyé avec succès !</p>
                    <p>Nous vous répondrons dans les plus brefs délais.</p>
                  </div>
                )}
              </form>
            </div>

            <div className="contact-info">
              <AnimatedSection>
                <div className="info-card">
                  <h3 className="info-title">Informations de contact</h3>
                  <div className="info-item">
                    <span className="info-label">Email</span>
                    <a href="mailto:contact@soup-juice.fr" className="info-value">
                      contact@soup-juice.fr
                    </a>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Téléphone</span>
                    <a href="tel:+33123456789" className="info-value">
                      +33 1 23 45 67 89
                    </a>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Horaires</span>
                    <span className="info-value">
                      Lundi - Vendredi : 9h - 18h
                    </span>
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </main>
  );
};
