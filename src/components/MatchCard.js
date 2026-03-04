import React from "react";
import "./MatchCard.css";

function MatchCard({
  team1,
  team2,
  logo1,
  logo2,
  score,
  date,
  stadium,
  competition,
  status,
  minute
}) {

  const isLive = status === "LIVE";

  return (
    <div className={`match-card ${isLive ? "live-card" : ""}`}>

      <div className="match-top">
        <span className="competition">{competition}</span>

        <span className={`status ${status.toLowerCase()}`}>
          {status} {isLive && `${minute}'`}
        </span>
      </div>

      <div className="match-date">{date}</div>

      <div className="match-content">

        <div className="team">
          <img src={logo1} alt={team1} />
          <p>{team1}</p>
        </div>

        <div className="score">
          {score}
        </div>

        <div className="team">
          <img src={logo2} alt={team2} />
          <p>{team2}</p>
        </div>

      </div>

      {isLive && (
        <div className="progress-bar">
          <div 
            className="progress" 
            style={{ width: `${minute}%` }}
          ></div>
        </div>
      )}

      <div className="stadium">{stadium}</div>

      <button className="details-btn">
        Voir Détails
      </button>

    </div>
  );
}

export default MatchCard;