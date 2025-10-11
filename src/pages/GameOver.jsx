import { useContext } from "react";
import { GameContext } from "../GameProvider.jsx";
import { Link } from "react-router-dom";

function GameOver(){
    const { restart } = useContext(GameContext);

    return(
        <>
            <div className="flex-1 rounded-2xl bg-cyan-400 w-2/5 space-y-8 grid p-10 m-6 text-white place-self-center">
                <h1 className="text-6xl font-bold place-self-center">
                    Game Over
                </h1>
                <h1 className="text-3xl font-serif place-self-center">
                    that's your memory's limits
                </h1>
                <Link to='/game' className="place-self-center">
                    <button className="rounded-2xl bg-gray-400 w-fit p-2 font-bold cursor-pointer"
                        onClick={() => restart()}
                    >
                        RESTART
                    </button>
                </Link>
            </div>
        </>
    )
}

export default GameOver