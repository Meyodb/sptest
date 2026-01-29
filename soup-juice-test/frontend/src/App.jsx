import { HashRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { ScrollToTop } from "./components/ScrollToTop";
import { Home } from "./pages/Home";
import { ADN } from "./pages/ADN";
import { Histoire } from "./pages/Histoire";
import { Produits } from "./pages/Produits";
import { Restaurants } from "./pages/Restaurants";
import { Contact } from "./pages/Contact";
import { MentionsLegales } from "./pages/MentionsLegales";
import { PolitiqueConfidentialite } from "./pages/PolitiqueConfidentialite";
import { PolitiqueCookies } from "./pages/PolitiqueCookies";
import { CGU } from "./pages/CGU";
import { Formation } from "./pages/Formation";
import { FormationSection } from "./pages/FormationSection";

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="cojean-style">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/produits" element={<Produits />} />
          <Route path="/adn" element={<ADN />} />
          <Route path="/histoire" element={<Histoire />} />
          <Route path="/restaurants" element={<Restaurants />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/mentions-legales" element={<MentionsLegales />} />
          <Route path="/politique-confidentialite" element={<PolitiqueConfidentialite />} />
          <Route path="/politique-cookies" element={<PolitiqueCookies />} />
          <Route path="/cgu" element={<CGU />} />
          <Route path="/formation" element={<Formation />} />
          <Route path="/formation/:sectionId" element={<FormationSection />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
