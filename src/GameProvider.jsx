import { createContext, useState } from "react";
import { imgMap } from './data/data.js'

export const GameContext = createContext();

function GameProvider({children}){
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

            if (selected.length > bestScore) {
                setBestScore(selected.length);
                localStorage.setItem("bestScore", selected.length);
            }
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

    const score = selected.length;

    return(
        <>
            <GameContext.Provider
                value={{ score, bestScore, gameOver, currentCards, restart, handleClick, getRandomCards}}
            >
                {children}
            </GameContext.Provider>
        </>
    )
}

export default GameProvider