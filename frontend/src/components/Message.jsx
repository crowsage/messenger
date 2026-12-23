import { useAuth } from "../context/AuthContext"
import { LuCheckCheck } from "react-icons/lu";


export default function Message({ content, created_at, sender, read_by }) {

    // Hooks

    // Context
    const { user } = useAuth()

    // Variables
    const formattedDate = new Date(created_at).toLocaleTimeString([], {
        hour: "numeric",
        minute: "2-digit",
    })

    const isOwn = sender === user.id
    const isRead = read_by?.some(id => id !== sender) ?? false
    return (
        <span className={`messageBubble ${isOwn ? "sended" : "received"}`}>
            <span className="messageContent">{content}</span>
            <span className="messageData">
                <span>{formattedDate}</span>
                {isOwn && <LuCheckCheck className={`icon ${isRead ? "readed" : ""}`} />}
            </span>
        </span>
    )
}