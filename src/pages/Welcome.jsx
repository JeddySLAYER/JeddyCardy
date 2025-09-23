import { Link } from "react-router-dom";

function Welcome(){
    return (
        <>
            <div className='flex-1 flex justify-center items-center overflow-auto'>
                <div className="w-1/3 h-2/5 grid">
                    <Link to='/game'>
                        <a>
                            <div className="w-1/3 rounded-full bg-cyan-400 p-5 hover:scale-120 duration-300 place-self-center">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                                    <path fill='#fafafa' d="M187.2 100.9C174.8 94.1 159.8 94.4 147.6 101.6C135.4 108.8 128 121.9 128 136L128 504C128 518.1 135.5 531.2 147.6 538.4C159.7 545.6 174.8 545.9 187.2 539.1L523.2 355.1C536 348.1 544 334.6 544 320C544 305.4 536 291.9 523.2 284.9L187.2 100.9z"/>
                                </svg>
                            </div>
                        </a>
                    </Link>
                    <Link to='/leaderboard'>
                        <a>
                            <div className="w-1/4 rounded-full bg-cyan-400 p-5 hover:scale-120 duration-300 place-self-end">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                                    <path fill='#fafafa' d="M320 64C324.6 64 329.2 65 333.4 66.9L521.8 146.8C543.8 156.1 560.2 177.8 560.1 204C559.6 303.2 518.8 484.7 346.5 567.2C329.8 575.2 310.4 575.2 293.7 567.2C121.3 484.7 80.6 303.2 80.1 204C80 177.8 96.4 156.1 118.4 146.8L306.7 66.9C310.9 65 315.4 64 320 64z"/>
                                </svg>
                            </div>
                        </a>
                    </Link>
                </div>
            </div>
        </>
    )
}

export default Welcome