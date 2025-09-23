function Header({score, bestScore}){
    return (
        <>
            <div className="w-full h-24 bg-cyan-400 flex">
                <div className="font-serif text-4xl text-white place-self-center m-auto grid">
                    <h2>
                        memory card
                    </h2>
                    <h2 className="text-2xl m-auto">
                        test your memory
                    </h2>
                </div>
                <div className="bg-blue-600 rounded-lg place-self-center mr-5 p-2 grid">
                    <div className="flex">
                        <h5>
                        score : {score}
                        </h5>
                        <span>
                            
                        </span>
                    </div>
                    <div className="flex">
                        <h5>
                        best score : {bestScore}
                        </h5>
                        <span>
                            
                        </span>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Header