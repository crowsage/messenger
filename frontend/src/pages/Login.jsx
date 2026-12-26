import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import { useAuth } from "../context/AuthContext"


export default function Login() {
    // States and Variables
    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")

    // Others
    const navigate = useNavigate()
    const { login, token } = useAuth()

    // UseEffects


    // Functions
    async function handleSubmit(e) {
        e.preventDefault()
        setError("")

        const loggedIn = await login(username, password)

        if (loggedIn) {
            navigate("/chat")
        } else {
            setError("Username or Password is wrong")
        }
    }

    return (
        <div className="container">

            <div className="formContainer">
                <h1>Login</h1>
                {error && <span className="authError error">{error}</span>}
                <form onSubmit={handleSubmit} className="loginForm authForm">
                    <label htmlFor="username">Username</label>
                    <input id="username" autoComplete="username" type="text" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} />
                    <label htmlFor="password">Password</label>
                    <input id="password" autoComplete="current-password" type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
                    <button type="submit" className="authBtn">Login</button>
                    <span className="authLink">Don't have an account? <Link className="links" to={"/register"}>Register</Link></span>
                </form>
            </div>
        </div>
    )
}