function GameOver({onClick}){
    return(
        <>
            <div className="rounded-2xl bg-cyan-400 min-w-2/5 min-h-3/5 space-y-8 grid p-10 text-white">
                <h1 className="text-6xl font-bold place-self-center">
                    Game Over
                </h1>
                <h1 className="text-3xl font-serif place-self-center">
                    that's your memory's limits
                </h1>
                <button className="rounded-2xl bg-gray-400 w-fit p-2 place-self-center font-bold cursor-pointer"
                    onClick={onClick}
                >
                    RESTART
                </button>
            </div>
        </>
    )
}

export default GameOver