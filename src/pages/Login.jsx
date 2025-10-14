import { Link } from "react-router-dom";

function Login(){
    return (
        <>
            <div className="flex-1 grid w-1/3 space-y-5 place-self-center mt-5 mb-5">
                <form action="" className="grid p-8 space-y-8 bg-cyan-400 rounded-2xl">
                    <input type="email" placeholder="Email" className="min-h-10 rounded-2xl border-2 border-blue-500 placeholder:text-blue-500 p-2 bg-cyan-200" required/>
                    <input type="password" placeholder="Password" className="min-h-10 rounded-2xl border-2 border-blue-500 placeholder:text-blue-500 p-2 bg-cyan-200" required/>
                    <input type="submit" name="" id="" className="rounded-2xl bg-blue-500 w-fit p-3 place-self-center font-bold cursor-pointer"/>
                </form>
                <div className="flex place-self-center">
                    <h1>
                        Don't have an account yet ?
                    </h1>
                    <Link to="/register">
                        <a href="" className="text-blue-500">
                            Register
                        </a>
                    </Link>
                </div>
            </div>
        </>
    )
}

export default Login