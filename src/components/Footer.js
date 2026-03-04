import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer-glass">

      <div className="footer-container">

        {/* Column 1 */}
        <div className="footer-col animate">
          <h2 className="footer-logo">
            DIWAN<span>SPORT</span>
          </h2>
          <p className="footer-desc">
            Toute l’actualité sportive en direct : Ligue 1, Champions League,
            matchs live, résultats et analyses.
          </p>
        </div>

        {/* Column 2 */}
        <div className="footer-col animate" style={{animationDelay: "0.2s"}}>
          <h3>Quick Links</h3>
          <ul>
            <li><a href="#">Accueil</a></li>
            <li><a href="#">Matchs</a></li>
            <li><a href="#">Classement</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </div>

        {/* Column 3 */}
        <div className="footer-col animate" style={{animationDelay: "0.4s"}}>
          <h3>Compétitions</h3>
          <ul>
            <li><a href="#">Ligue 1 Tunisie</a></li>
            <li><a href="#">Champions League</a></li>
            <li><a href="#">Premier League</a></li>
            <li><a href="#">La Liga</a></li>
          </ul>
        </div>

        {/* Column 4 */}
        <div className="footer-col animate" style={{animationDelay: "0.6s"}}>
          <h3>Newsletter</h3>
          <div className="newsletter">
            <input type="email" placeholder="Votre email" />
            <button>S'abonner</button>
          </div>

          <div className="socials">
            <a href="#"><img src="https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg" alt="Facebook" /></a>
            <a href="#"><img src="https://upload.wikimedia.org/wikipedia/commons/e/e7/Instagram_logo_2016.svg" alt="Instagram" /></a>
            <a href="#"><img src="https://upload.wikimedia.org/wikipedia/commons/0/09/YouTube_full-color_icon_(2017).svg" alt="YouTube" /></a>
          </div>
        </div>

      </div>

      <div className="footer-bottom animate" style={{animationDelay: "0.8s"}}>
        © 2026 DIWAN SPORT - Tous droits réservés
      </div>

    </footer>
  );
}

export default Footer;