import { useEffect, useState } from "react"
import { useAuth } from "../context/AuthContext"
import { useApiClient } from "../hooks/useApiClient"
import { useNavigate } from "react-router-dom"
import { BiSearch } from "react-icons/bi"
import ChatItem from "./ChatItem"
import UserItem from "./UserItem"
import { AiOutlineUsergroupAdd } from "react-icons/ai"



export default function Sidebar({ chats, fetchChats, setShowNewGroupModal, chatId, activeChat }) {
    // States and Variables
    const [searchInput, setSearchInput] = useState("")
    const [searchResult, setSearchResult] = useState([])

    // Others
    const { user } = useAuth()
    const apiClient = useApiClient()
    const navigate = useNavigate()

    // UseEffects

    // - Login Checker
    useEffect(() => {
        if (!user) {
            navigate("/login")
        }
    }, [user])

    // - Searching
    useEffect(() => {
        async function searchUsers(query) {

            const data = await apiClient(`api/users/search/?q=${query}`, { method: "GET" })
            console.log(data)
            setSearchResult(data)
        }
        const myTimeout = setTimeout(() => {
            searchUsers(searchInput)
        }, 300)
        return () => clearTimeout(myTimeout)

    }, [searchInput])


    // Functions
    async function resultClickHandler(otherUserId) {

        const data = await apiClient("api/chat/new/",
            {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    "type": "direct",
                    "other_user": otherUserId,
                    "name": ""
                })
            })

        if (data.id) {
            navigate(`/chat/${data.id}`)
            setSearchInput("")
            setSearchResult([])
            await fetchChats()
        }

    }



    return (
        <div className={`mainSidebar ${chatId ? "chatOpened" : ""}`}>
            <div className="sidebarHeader">
                <div className="sidebarNav">
                    <h1 className="logo" onClick={() => navigate("/")}>Messenger</h1>
                    <span className="groupModalBtn" onClick={(e) => { e.stopPropagation(); setShowNewGroupModal(true) }} title="Create a new group."><AiOutlineUsergroupAdd size={20} /></span>
                </div>
                <input type="text" value={searchInput} onChange={(e) => setSearchInput(e.target.value)} className="searchInput" placeholder="Search for users" />
            </div>

            <div className="chatListContainer">
                {chats && chats.map((chat) => (
                    <ChatItem key={chat.id} chat={chat} activeChat={activeChat} />
                ))}

                {searchResult.length > 0 && <div className="sectionDivider">NEW CONTACTS</div>}
                <div className="searchResultContainer">
                    {searchResult.length > 0 && searchResult.map((result) => (
                        <UserItem key={result.id} result={result} resultClickHandler={resultClickHandler} />
                    ))}
                </div>
            </div>

        </div>
    )
}