import React from "react";
import MatchCard from "./MatchCard";

function MatchList() {

  const matches = [
    {
      team1: "Espérance",
      team2: "Club Africain",
      logo1: "https://upload.wikimedia.org/wikipedia/fr/thumb/6/6b/EST_New_Logo_2012.png/1280px-EST_New_Logo_2012.png",
      logo2: "https://upload.wikimedia.org/wikipedia/fr/3/33/Logo_Club_africain.svg",
      score: "2 - 1",
      date: "03 Mars 2025",
      stadium: "Stade de Radès",
      competition: "Ligue 1 Tunisie",
      status: "LIVE",
      minute: 65
    },
    {
      team1: "Avenir Sportif de Gabes",
      team2: "Stade gabesien",
      logo1: "https://upload.wikimedia.org/wikipedia/fr/0/00/AS_Gab%C3%A8s_%28logo%29.png",
      logo2: "https://upload.wikimedia.org/wikipedia/fr/a/a6/Stade_Gab%C3%A8sien_Ancien.png",
      score: "3 - 0",
      date: "17 Février 2024",
      stadium: "Stade Gabes",
      competition: "Ligue 1 Tunisie",
      status: "FT",
      minute: 90
    }
  ];

  return (
    <div style={{
      display: "flex",
      flexWrap: "wrap",
      justifyContent: "center",
      background: "#0f0f0f",
      padding: "50px 0"
    }}>
      {matches.map((match, index) => (
        <MatchCard key={index} {...match} />
      ))}
    </div>
  );
}

export default MatchList;