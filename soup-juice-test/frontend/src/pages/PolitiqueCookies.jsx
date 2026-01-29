import "./Legal.css";

export const PolitiqueCookies = () => {
  return (
    <main className="legal-page">
      <section className="legal-hero">
        <div className="legal-hero-content">
          <h1 className="legal-title">Politique de Cookies</h1>
          <p className="legal-subtitle">Utilisation des cookies sur notre site</p>
        </div>
      </section>

      <div className="content-section legal-section">
        <div className="legal-container">
          <div className="legal-content">
            <section className="legal-block">
                  <h2 className="legal-block-title">1. Qu'est-ce qu'un cookie ?</h2>
                  <div className="legal-block-content">
                    <p>
                      Un cookie est un petit fichier texte déposé sur votre terminal (ordinateur, tablette, smartphone) 
                      lors de la visite d'un site web. Il permet au site de reconnaître votre navigateur et de mémoriser 
                      certaines informations vous concernant.
                    </p>
                    <p>
                      Les cookies ne peuvent pas endommager votre terminal ni contenir de virus.
                    </p>
                  </div>
                </section>

            <section className="legal-block">
                  <h2 className="legal-block-title">2. Types de cookies utilisés</h2>
                  <div className="legal-block-content">
                    <h3 className="legal-subtitle">2.1. Cookies strictement nécessaires</h3>
                    <p>
                      Ces cookies sont indispensables au fonctionnement du site. Ils ne peuvent pas être désactivés. 
                      Ils sont généralement définis en réponse à des actions que vous effectuez et qui équivalent à une demande de services.
                    </p>
                    <p>
                      <strong>Exemples :</strong>
                    </p>
                    <ul>
                      <li>Mémorisation de vos préférences de langue</li>
                      <li>Maintien de votre session de navigation</li>
                      <li>Cookies de sécurité</li>
                    </ul>
                    <p>
                      <strong>Durée de conservation :</strong> Session ou [À COMPLÉTER - Durée]
                    </p>

                    <h3 className="legal-subtitle">2.2. Cookies de performance et d'analyse</h3>
                    <p>
                      Ces cookies nous permettent de comprendre comment les visiteurs utilisent notre site en collectant 
                      et rapportant des informations de manière anonyme.
                    </p>
                    <p>
                      [À COMPLÉTER - Indiquez si vous utilisez Google Analytics, Matomo, ou autre outil d'analyse]
                    </p>
                    <p>
                      <strong>Durée de conservation :</strong> [À COMPLÉTER - Durée, généralement 13 mois maximum]
                    </p>

                    <h3 className="legal-subtitle">2.3. Cookies de fonctionnalité</h3>
                    <p>
                      Ces cookies permettent au site de se souvenir des choix que vous faites (comme votre nom d'utilisateur, 
                      votre langue ou la région dans laquelle vous vous trouvez) et de fournir des fonctionnalités améliorées et personnalisées.
                    </p>
                    <p>
                      <strong>Durée de conservation :</strong> [À COMPLÉTER - Durée]
                    </p>

                    <h3 className="legal-subtitle">2.4. Cookies de ciblage/publicité</h3>
                    <p>
                      [À COMPLÉTER - Indiquez si vous utilisez des cookies publicitaires ou de ciblage]
                    </p>
                    <p>
                      Ces cookies peuvent être définis par nos partenaires publicitaires sur notre site pour créer un profil 
                      de vos intérêts et vous montrer des publicités pertinentes sur d'autres sites.
                    </p>
                    <p>
                      <strong>Durée de conservation :</strong> [À COMPLÉTER - Durée]
                    </p>
                  </div>
                </section>

            <section className="legal-block">
                  <h2 className="legal-block-title">3. Liste détaillée des cookies</h2>
                  <div className="legal-block-content">
                    <table className="cookies-table">
                      <thead>
                        <tr>
                          <th>Nom du cookie</th>
                          <th>Finalité</th>
                          <th>Durée</th>
                          <th>Type</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>[À COMPLÉTER]</td>
                          <td>[À COMPLÉTER - Ex: Mémorisation des préférences]</td>
                          <td>[À COMPLÉTER - Ex: 13 mois]</td>
                          <td>Nécessaire / Performance / Fonctionnalité</td>
                        </tr>
                        {/* Ajoutez d'autres lignes selon vos cookies */}
                      </tbody>
                    </table>
                    <p className="legal-note">
                      <em>Note : Cette liste doit être mise à jour en fonction des cookies réellement utilisés sur votre site.</em>
                    </p>
                  </div>
                </section>

            <section className="legal-block">
                  <h2 className="legal-block-title">4. Gestion des cookies</h2>
                  <div className="legal-block-content">
                    <h3 className="legal-subtitle">4.1. Paramétrage de votre navigateur</h3>
                    <p>
                      Vous pouvez configurer votre navigateur pour qu'il accepte ou refuse les cookies. 
                      Voici comment procéder selon votre navigateur :
                    </p>
                    <ul>
                      <li>
                        <strong>Google Chrome :</strong> Paramètres → Confidentialité et sécurité → Cookies et autres données de sites
                      </li>
                      <li>
                        <strong>Mozilla Firefox :</strong> Options → Vie privée et sécurité → Cookies et données de sites
                      </li>
                      <li>
                        <strong>Safari :</strong> Préférences → Confidentialité → Cookies et données de sites web
                      </li>
                      <li>
                        <strong>Microsoft Edge :</strong> Paramètres → Cookies et autorisations de site
                      </li>
                    </ul>
                    <p>
                      <strong>Attention :</strong> Le refus des cookies peut affecter le fonctionnement de certaines fonctionnalités du site.
                    </p>

                    <h3 className="legal-subtitle">4.2. Bandeau de consentement</h3>
                    <p>
                      Lors de votre première visite, un bandeau vous informe de l'utilisation des cookies et vous permet 
                      de choisir ceux que vous acceptez.
                    </p>
                    <p>
                      Vous pouvez modifier vos préférences à tout moment en cliquant sur le lien "Gérer les cookies" 
                      présent en bas de chaque page.
                    </p>
                  </div>
                </section>

            <section className="legal-block">
                  <h2 className="legal-block-title">5. Cookies tiers</h2>
                  <div className="legal-block-content">
                    <p>
                      Certains cookies sont déposés par des services tiers (réseaux sociaux, outils d'analyse, etc.). 
                      Nous n'avons pas le contrôle sur ces cookies.
                    </p>
                    <p>
                      [À COMPLÉTER - Listez les services tiers qui déposent des cookies, par exemple :]
                    </p>
                    <ul>
                      <li>[À COMPLÉTER - Ex: Google Analytics, Facebook, etc.]</li>
                    </ul>
                    <p>
                      Pour plus d'informations sur ces cookies, consultez les politiques de confidentialité de ces services tiers.
                    </p>
                  </div>
                </section>

            <section className="legal-block">
                  <h2 className="legal-block-title">6. Durée de conservation</h2>
                  <div className="legal-block-content">
                    <p>
                      Les cookies sont conservés pour une durée maximale de 13 mois à compter de leur dépôt sur votre terminal.
                    </p>
                    <p>
                      Passé ce délai, les cookies expirent automatiquement et sont supprimés.
                    </p>
                  </div>
                </section>

            <section className="legal-block">
                  <h2 className="legal-block-title">7. Vos droits</h2>
                  <div className="legal-block-content">
                    <p>
                      Conformément à la réglementation en vigueur, vous disposez d'un droit d'opposition et de retrait 
                      de votre consentement concernant les cookies non strictement nécessaires.
                    </p>
                    <p>
                      Vous pouvez exercer ce droit à tout moment en modifiant les paramètres de votre navigateur ou 
                      en utilisant notre outil de gestion des cookies.
                    </p>
                  </div>
                </section>

            <section className="legal-block">
                  <h2 className="legal-block-title">8. Modifications</h2>
                  <div className="legal-block-content">
                    <p>
                      Nous nous réservons le droit de modifier cette politique de cookies à tout moment. 
                      Les modifications entrent en vigueur dès leur publication sur le site.
                    </p>
                    <p>
                      <strong>Dernière mise à jour :</strong> 14 janvier 2026
                    </p>
                  </div>
                </section>

            <section className="legal-block">
                  <h2 className="legal-block-title">9. Contact</h2>
                  <div className="legal-block-content">
                    <p>
                      Pour toute question concernant notre utilisation des cookies, vous pouvez nous contacter :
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
