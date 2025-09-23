function Card({title, image, onClick}){
    return (
        <>
            <div className="rounded-2xl w-72 h-96 p-5 grid bg-cyan-400 cursor-pointer"
                onClick={onClick}
            >
                    <img src={image} alt="" className="w-64 h-80 object-cover rounded-2xl"/>
                    <h1 className="font-bold text-white text-xl m-auto mt-2">
                        {title}
                    </h1>
            </div>
        </>
    )
}

export default Card