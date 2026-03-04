import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import MatchList from "./components/MatchList";
import PlayerList from "./components/PlayerList";
import Footer from "./components/Footer"; 

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <h2 style={{ textAlign: "center", marginTop: "40px" }}>
        🇹🇳 Joueurs Tunisiens
      </h2>
      <PlayerList />
      <MatchList />
      <Footer />
    </>
  );
}

export default App;