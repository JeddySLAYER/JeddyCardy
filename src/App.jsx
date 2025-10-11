import { Routes, Route } from "react-router-dom";
import { useContext } from "react";
import { GameContext } from "./GameProvider.jsx";

import Game from './pages/Game.jsx'
import GameOver from './pages/GameOver.jsx'
import Welcome from './pages/Welcome.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import LeaderBoard from './pages/LeaderBoard.jsx'
import Faq from './pages/Faq.jsx'
import PageNotFound from './pages/PageNotFound.jsx'
import Header from "./components/Header"
import Footer from "./components/Footer"
import bg from './assets/bg.jpg'

function App() {
  const { score, bestScore } = useContext(GameContext);

  return (
    <div className='flex flex-col min-h-screen bg-cover'
      style={{
        backgroundImage : `url(${bg})`
      }}
    >
      <Header 
        score={score}
        bestScore={bestScore}
      />
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/game" element={<Game />} />
        <Route path="/gameover" element={<GameOver />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/leaderboard" element={<LeaderBoard />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="*" element={<PageNotFound />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App
