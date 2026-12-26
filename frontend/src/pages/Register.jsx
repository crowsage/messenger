import { useState } from "react"
import { API_URL } from "../config.js"
import { useNavigate, Link } from "react-router-dom"


export default function Register() {
    // States and Variables
    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const [error, setError] = useState("")

    // Others
    const navigate = useNavigate()


    // UseEffects


    // Functions
    async function handleSubmit(e) {
        e.preventDefault()
        setError("")

        // Validation
        if (username.length < 3) {
            setError("Username must be atleast 3 Characters.")
            return
        } else if (password.length < 8) {
            setError("Password must be atleast 8 Characters.")
            return
        }



        const registered = await registerUser(username, password, email)

        if (registered === true) {
            navigate("/login")
            return
        }

        setError(registered || "Something went wrong")

    }

    async function registerUser(username, password, email) {

        const response = await fetch(`${API_URL}/api/users/register/`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, password, email })
        })

        if (response.ok) {
            return true
        } else {

            const data = await response.json()
            const registerError = data.username?.[0] || "Something went wrong"
            return registerError
        }
    }

    return (
        <div className="container">

            <div className="formContainer">
                <h1>Signup</h1>
                {error && <span className="authError error">{error}</span>}

                <form onSubmit={handleSubmit} className="registerForm authForm">

                    <label htmlFor="username">Username</label>
                    <input id="username" type="text" name="username" placeholder="Arthur" value={username} onChange={(e) => setUsername(e.target.value)} />
                    <label htmlFor="email">Email</label>
                    <input id="email" type="email" name="email" placeholder="morgan@gmail.com" value={email} onChange={(e) => setEmail(e.target.value)} />
                    <label htmlFor="password">Password</label>
                    <input id="password" type="password" name="password" placeholder="jellybeans" value={password} onChange={(e) => setPassword(e.target.value)} />
                    <button type="submit" >Signup</button>
                    <span className="authLink">Already have an account? <Link className="links" to={"/login"}>Login</Link></span>
                </form>
            </div >
        </div>
    )
}