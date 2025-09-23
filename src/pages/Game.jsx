import { useState } from 'react'
import { imgMap } from '../data/data.js'
import Card from '../components/Card.jsx'
import GameOver from './GameOver.jsx';
import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'
import img1 from '../assets/img1.jpg'


function Game() {
  const [selected, setSelected] = useState([]);
  const [gameOver, setGameOver] = useState(false);

  const [bestScore, setBestScore] = useState(() => {
    return parseInt(localStorage.getItem("bestScore")) || 0;
  });
  
  const getRandomCards = () => {
    return [...imgMap].sort(() => Math.random() - 0.5).slice(0, 4);
  };

  const [currentCards, setCurrentCards] = useState(getRandomCards());

  const handleClick = (title) => {
    if (selected.includes(title)) {
      setGameOver(true);
    } else {
      setSelected([...selected, title]);
      setCurrentCards(getRandomCards());

      if (selected.length > bestScore) {
      setBestScore(selected.length);
      localStorage.setItem("bestScore", selected.length);
    }
    }
  };

  const restart = () => {
    setSelected([]);
    setGameOver(false);
    setCurrentCards(getRandomCards());
  };

  return (
    <>
      <Header 
        score={selected.length}
        bestScore={bestScore}
      />
      <div className='flex-1 flex justify-center items-center overflow-auto bg-cover'
        style={{
          backgroundImage : `url(${img1})`
        }}
      >
        {gameOver ? (
          <>
            <GameOver 
              onClick = {() => restart()}
            />
          </>
        ) : (
          <div className='p-5 flex flex-wrap space-x-3 space-y-5'>
            {currentCards.map((card, index) => (
              <Card 
                key = {index}
                title = {card.title}
                image = {card.image}
                onClick = {() => handleClick(card.title)}
              />
            ))}
          </div>
        )}
      </div>
      <Footer />
    </>
  )
}

export default Game
