import { useNavigate } from "react-router-dom";
import { useContext, useEffect } from "react";
import { GameContext } from "../GameProvider.jsx";
import Card from '../components/Card.jsx'

function Game() {
  const navigate = useNavigate();
  const { gameOver, currentCards, handleClick } = useContext(GameContext);

  useEffect(() => {
    if (gameOver) {
      navigate('/gameover');
    }
  }, [gameOver, navigate]);
  
  return (
    <>
      <div className='flex-1 flex justify-center items-center overflow-auto bg-cover'>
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
      </div>
    </>
  )
}

export default Game
