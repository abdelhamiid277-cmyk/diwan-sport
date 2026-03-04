import React from "react";
import "./PlayerCard.css";

function PlayerCard({ name, position, club, age, img }) {
  return (
    <div className="player-card">

      <div className="image-container">
        <img src={img} alt={name} />
      </div>

      <div className="player-info">
        <h3>
          {name} <span className="flag">🇹🇳</span>
        </h3>

        <p>{position}</p>
        <p>{club}</p>
        <p>{age} ans</p>

        <button className="profile-btn">
          Voir Profil
        </button>
      </div>

    </div>
  );
}

export default PlayerCard;