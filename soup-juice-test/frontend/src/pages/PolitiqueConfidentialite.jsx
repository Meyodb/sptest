import "./Legal.css";

export const PolitiqueConfidentialite = () => {
  return (
    <main className="legal-page">
      <section className="legal-hero">
        <div className="legal-hero-content">
          <h1 className="legal-title">Politique de Confidentialité</h1>
          <p className="legal-subtitle">Protection de vos données personnelles</p>
        </div>
      </section>

      <div className="content-section legal-section">
        <div className="legal-container">
          <div className="legal-content">
            <section className="legal-block">
                  <h2 className="legal-block-title">1. Introduction</h2>
                  <div className="legal-block-content">
                    <p>
                      La présente politique de confidentialité a pour objet d'informer les utilisateurs du site Soup & Juice 
                      sur la manière dont sont collectées, utilisées et protégées leurs données personnelles.
                    </p>
                    <p>
                      Cette politique est conforme au Règlement Général sur la Protection des Données (RGPD) et à la loi 
                      "Informatique et Libertés" du 6 janvier 1978 modifiée.
                    </p>
                    <p>
                      <strong>Dernière mise à jour :</strong> 14 janvier 2026
                    </p>
                  </div>
                </section>

            <section className="legal-block">
                  <h2 className="legal-block-title">2. Responsable du traitement</h2>
                  <div className="legal-block-content">
                    <p>
                      Le responsable du traitement des données personnelles est :
                    </p>
                    <p>
                      <strong>WHATEVER</strong><br />
                      Société par actions simplifiée (SAS)<br />
                      54 AVENUE KLEBER, 75016 PARIS<br />
                      SIREN : 439 077 462<br />
                      SIRET : 439 077 462 00026<br />
                      Numéro de TVA intracommunautaire : FR43439077462<br />
                      Email : contact@soup-juice.fr<br />
                      Téléphone : +33 1 23 45 67 89
                    </p>
                  </div>
                </section>

            <section className="legal-block">
                  <h2 className="legal-block-title">3. Données collectées</h2>
                  <div className="legal-block-content">
                    <p>
                      Nous collectons les données personnelles suivantes via notre formulaire de contact :
                    </p>
                    <ul>
                      <li>Nom et prénom</li>
                      <li>Adresse email</li>
                      <li>Numéro de téléphone</li>
                      <li>Nom de l'entreprise (si contact professionnel)</li>
                      <li>Fonction (si contact professionnel)</li>
                      <li>Message</li>
                    </ul>
                    <p>
                      Nous collectons également des données de navigation via les cookies (voir notre 
                      <a href="#/politique-cookies" className="legal-link"> Politique de Cookies</a>).
                    </p>
                  </div>
                </section>

            <section className="legal-block">
                  <h2 className="legal-block-title">4. Finalités du traitement</h2>
                  <div className="legal-block-content">
                    <p>
                      Les données personnelles collectées sont utilisées pour les finalités suivantes :
                    </p>
                    <ul>
                      <li>Répondre à vos demandes de contact</li>
                      <li>Gérer votre demande de recrutement (si applicable)</li>
                      <li>Gérer les demandes professionnelles</li>
                      <li>Améliorer nos services</li>
                      <li>Respecter nos obligations légales et réglementaires</li>
                    </ul>
                  </div>
                </section>

            <section className="legal-block">
                  <h2 className="legal-block-title">5. Base légale du traitement</h2>
                  <div className="legal-block-content">
                    <p>
                      Le traitement de vos données personnelles est fondé sur :
                    </p>
                    <ul>
                      <li><strong>Votre consentement</strong> : lorsque vous remplissez le formulaire de contact</li>
                      <li><strong>L'exécution d'une mesure précontractuelle</strong> : pour répondre à votre demande</li>
                      <li><strong>L'intérêt légitime</strong> : pour améliorer nos services</li>
                      <li><strong>Le respect d'une obligation légale</strong> : pour conserver certaines données</li>
                    </ul>
                  </div>
                </section>

            <section className="legal-block">
                  <h2 className="legal-block-title">6. Durée de conservation</h2>
                  <div className="legal-block-content">
                    <p>
                      Vos données personnelles sont conservées pour les durées suivantes :
                    </p>
                    <ul>
                      <li><strong>Données du formulaire de contact :</strong> 3 ans à compter de la dernière interaction</li>
                      <li><strong>Données de navigation (cookies) :</strong> 13 mois maximum</li>
                      <li><strong>Données à caractère comptable :</strong> 10 ans (obligation légale)</li>
                    </ul>
                    <p>
                      Passé ces délais, vos données sont supprimées ou anonymisées.
                    </p>
                  </div>
                </section>

            <section className="legal-block">
                  <h2 className="legal-block-title">7. Destinataires des données</h2>
                  <div className="legal-block-content">
                    <p>
                      Vos données personnelles sont destinées à :
                    </p>
                    <ul>
                      <li>L'équipe de Soup & Juice pour le traitement de votre demande</li>
                      <li>Nos prestataires techniques (hébergeur, service d'email) dans le cadre de l'exécution de leurs missions</li>
                      <li>Les autorités compétentes en cas d'obligation légale</li>
                    </ul>
                    <p>
                      Nous ne vendons ni ne louons vos données personnelles à des tiers à des fins commerciales.
                    </p>
                  </div>
                </section>

            <section className="legal-block">
                  <h2 className="legal-block-title">8. Transferts hors Union Européenne</h2>
                  <div className="legal-block-content">
                    <p>
                      [À COMPLÉTER - Indiquez si vous utilisez des services hébergés hors UE]
                    </p>
                    <p>
                      Si vos données sont transférées hors de l'Union Européenne, nous nous assurons que des garanties appropriées 
                      sont mises en place pour protéger vos données conformément au RGPD.
                    </p>
                  </div>
                </section>

            <section className="legal-block">
                  <h2 className="legal-block-title">9. Vos droits</h2>
                  <div className="legal-block-content">
                    <p>
                      Conformément au RGPD, vous disposez des droits suivants concernant vos données personnelles :
                    </p>
                    <ul>
                      <li><strong>Droit d'accès :</strong> vous pouvez obtenir une copie de vos données personnelles</li>
                      <li><strong>Droit de rectification :</strong> vous pouvez demander la correction de vos données inexactes</li>
                      <li><strong>Droit à l'effacement :</strong> vous pouvez demander la suppression de vos données</li>
                      <li><strong>Droit à la limitation :</strong> vous pouvez demander la limitation du traitement de vos données</li>
                      <li><strong>Droit à la portabilité :</strong> vous pouvez récupérer vos données dans un format structuré</li>
                      <li><strong>Droit d'opposition :</strong> vous pouvez vous opposer au traitement de vos données</li>
                      <li><strong>Droit de retirer votre consentement :</strong> à tout moment, sans affecter la licéité du traitement basé sur le consentement effectué avant le retrait</li>
                    </ul>
                    <p>
                      Pour exercer ces droits, vous pouvez nous contacter :
                    </p>
                    <ul>
                      <li>Par email : contact@soup-juice.fr</li>
                      <li>Par courrier : 54 AVENUE KLEBER, 75016 PARIS</li>
                    </ul>
                    <p>
                      Nous vous répondrons dans un délai d'un mois maximum.
                    </p>
                    <p>
                      Vous avez également le droit d'introduire une réclamation auprès de la Commission Nationale de l'Informatique 
                      et des Libertés (CNIL) si vous estimez que vos droits ne sont pas respectés :
                    </p>
                    <p>
                      CNIL - 3 Place de Fontenoy - TSA 80715 - 75334 PARIS CEDEX 07<br />
                      Téléphone : 01 53 73 22 22<br />
                      Site web : <a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer" className="legal-link">www.cnil.fr</a>
                    </p>
                  </div>
                </section>

            <section className="legal-block">
                  <h2 className="legal-block-title">10. Sécurité des données</h2>
                  <div className="legal-block-content">
                    <p>
                      Nous mettons en œuvre toutes les mesures techniques et organisationnelles appropriées pour protéger vos données 
                      personnelles contre tout accès non autorisé, perte, destruction ou altération.
                    </p>
                    <p>
                      Cependant, aucune méthode de transmission sur Internet ou de stockage électronique n'est totalement sécurisée. 
                      Nous ne pouvons garantir une sécurité absolue de vos données.
                    </p>
                  </div>
                </section>

            <section className="legal-block">
                  <h2 className="legal-block-title">11. Modifications de la politique</h2>
                  <div className="legal-block-content">
                    <p>
                      Nous nous réservons le droit de modifier cette politique de confidentialité à tout moment. 
                      Les modifications entrent en vigueur dès leur publication sur le site.
                    </p>
                    <p>
                      Nous vous encourageons à consulter régulièrement cette page pour prendre connaissance de la dernière version.
                    </p>
                  </div>
                </section>

            <section className="legal-block">
                  <h2 className="legal-block-title">12. Contact</h2>
                  <div className="legal-block-content">
                    <p>
                      Pour toute question concernant cette politique de confidentialité ou le traitement de vos données personnelles, 
                      vous pouvez nous contacter :
                    </p>
                    <p>
                      <strong>Email :</strong> contact@soup-juice.fr<br />
                      <strong>Téléphone :</strong> +33 1 23 45 67 89<br />
                      <strong>Adresse :</strong> 54 AVENUE KLEBER, 75016 PARIS
                    </p>
                  </div>
                </section>
          </div>
        </div>
      </div>
    </main>
  );
};
