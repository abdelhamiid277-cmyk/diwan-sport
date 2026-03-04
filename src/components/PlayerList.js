import React from "react";
import PlayerCard from "./PlayerCard";

function PlayerList() {
  const players = [
    {
      name: "Wahbi Khazri",
      position: "Attaquant",
      club: "Sunderland",
      age: 32,
      img: "https://realites.com.tn/fr/wp-content/uploads/mig/1669979564.png",
    },
    {
      name: "Youssef Msakni",
      position: "Milieu Offensif",
      club: "Al Arabi",
      age: 33,
      img: "https://pbs.twimg.com/media/FURtkSfWYAsmcLm.jpg",
    },
    {
      name: "Aymen Abdennour",
      position: "Défenseur",
      club: "Toulouse",
      age: 34,
      img: "https://www.lequipe.fr/_medias/img-photo-jpg/aymen-abdennour-tunisie/1500000000776608/176:173,1232:878-828-552-75/507a3.jpg",
    },
  ];

  return (
    <div style={styles.container}>
      {players.map((player, index) => (
        <PlayerCard
          key={index}
          name={player.name}
          position={player.position}
          club={player.club}
          age={player.age}
          img={player.img}
        />
      ))}
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    flexWrap: "wrap",
  },
};

export default PlayerList;