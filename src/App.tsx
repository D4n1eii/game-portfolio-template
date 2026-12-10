import React from "react";
import Nav from "./Components/Nav";
import Hero from "./Components/Hero";
import Featured from "./Components/Featured";
import GamesSection from "./Components/GamesSection";
import About from "./Components/About";
import Contact from "./Components/Contact";
import Footer from "./Components/Footer";
import Showreel from "./Components/ShowReel";
import FavoriteGames from "./Components/FavoriteGames";


const App: React.FC = () => (
  <>
    <Nav />
    <main>
      <Hero />
      <Showreel />
      <Featured />
            <GamesSection />
            <FavoriteGames />

      <About />
      <Contact />
    </main>
    <Footer />
  </>
);

export default App;
