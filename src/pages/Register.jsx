function Register(){
    return (
        <>
            <form action="" className="flex-1 grid p-5 space-y-8 bg-cyan-400 rounded-2xl w-1/3 place-self-center mb-5">
                <input type="text" placeholder="Username" className="min-h-10 rounded-2xl border-2 border-blue-500 placeholder:text-blue-500 p-2 bg-cyan-200"/>
                <input type="email" placeholder="Email" className="min-h-10 rounded-2xl border-2 border-blue-500 placeholder:text-blue-500 p-2 bg-cyan-200"/>
                <input type="password" placeholder="Password" className="min-h-10 rounded-2xl border-2 border-blue-500 placeholder:text-blue-500 p-2 bg-cyan-200"/>
                <input type="password" placeholder="Confirm Password" className="min-h-10 rounded-2xl border-2 border-blue-500 placeholder:text-blue-500 p-2 bg-cyan-200"/>
                <input type="submit" name="" id="" className="rounded-2xl bg-blue-500 w-fit p-3 place-self-center font-bold"/>
            </form>
        </>
    )
}

export default Register