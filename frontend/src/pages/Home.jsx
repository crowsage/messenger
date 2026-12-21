import { useNavigate } from "react-router-dom"

export default function Home() {

    const navigate = useNavigate()

    return (
        <>
            <div className="container">

                <div className="introText">
                    <h1 className="heading entryAnimation delay-1">MESSENGER</h1>
                    <span className="subHeading entryAnimation delay-2">A simple chat app built using Django and React</span>
                    <button className="getStartedBtn entryAnimation delay-3" onClick={() => navigate("/register")}>Start Chatting</button>
                </div>
                <div className="featurePanel entryAnimation delay-4">
                    <div className="featureItem">Real-time messaging</div>
                    <div className="featureItem">Group chat</div>
                    <div className="featureItem">Typing indicator</div>
                    <div className="featureItem">Online status</div>
                </div>
            </div>
        </>
    )
}