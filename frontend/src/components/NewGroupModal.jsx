import { useState, useEffect } from "react"
import { useApiClient } from "../hooks/useApiClient"
import { BiSearch, BiRename } from "react-icons/bi"
import { RxCross1 } from "react-icons/rx";
import UserItem from "./UserItem"
import { useNavigate } from "react-router-dom";


export default function NewGroupModal({ setShowNewGroupModal }) {
    const [groupName, setGroupName] = useState("")
    const [userSelectSearch, setUserSelectSearch] = useState("")
    const [userSelectSearchResults, setUserSelectSearchResults] = useState([])
    const [users, setUsers] = useState([])
    const [error, setError] = useState("")

    const apiClient = useApiClient()

    const navigate = useNavigate()
    // - Searching
    useEffect(() => {
        async function searchUsers(query) {

            const data = await apiClient(`api/users/search/?q=${query}`, { method: "GET" })
            setUserSelectSearchResults(data)
        }
        const myTimeout = setTimeout(() => {
            searchUsers(userSelectSearch)
        }, 300)
        return () => clearTimeout(myTimeout)

    }, [userSelectSearch])


    function resultClickHandler(userId) {
        setUsers(prev => {
            if (prev.find(u => u.id === userId)) {
                return prev.filter(u => u.id !== userId)
            }
            const clickedUser = userSelectSearchResults.find(u => u.id === userId)
            return clickedUser ? [...prev, clickedUser] : prev
        })
    }


    async function createGroupHandler(name, users) {
        setError("")
        if (!name) {
            setError("Name is required!")
            return
        } else if (users.length < 2) {
            setError("Please select at least 2 users.")
            return
        }

        const data = await apiClient("api/chat/new/", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                "type": "group",
                "users": users.map(u => u.id),
                "name": name
            })

        })

        if (data) {
            navigate(`/chat/${data.id}`)
            setShowNewGroupModal(false)

        }


    }


    return (
        <div className="groupModalMainContainer">
            <div className="groupModalMain">
                <h4>Create New Group</h4>
                {error && <span className="error">{error}</span>}
                <div className="groupForm">
                    <input type="text" placeholder="Group Name" value={groupName} onChange={(e) => setGroupName(e.target.value)} className="groupNameInput" />
                    <input type="text" value={userSelectSearch} onChange={(e) => setUserSelectSearch(e.target.value)} className="searchInput" placeholder="Search User" />
                </div>
                { }
                <div className="groupUsers">
                    {users.length < 1 && userSelectSearchResults < 1 && <span className="emptyGroupModalMsg">Search for users to add them to the group :)</span>}
                    <div className="selectedUserContainer">
                        {users.length > 0 && <h4>Selected User</h4>}
                        {users && users.map((user) => (
                            <UserItem key={user.id} result={user} resultClickHandler={resultClickHandler} />
                        ))}
                    </div>
                    {users.length > 0 && userSelectSearchResults.length > 0 && <hr className="resultDivider" />}
                    <div className="searchResultContainer">


                        {userSelectSearchResults.length > 0 && <h4>Search Result</h4>}
                        {userSelectSearchResults.length > 0 && userSelectSearchResults.map((result) => (
                            <UserItem key={result.id} result={result} resultClickHandler={resultClickHandler} />
                        ))}
                    </div>
                </div>
                <div className="groupActions">

                    <button className="closeGroupModalBtn" onClick={(e) => { setShowNewGroupModal(false) }}>Cancel</button>
                    <button className="createGroupBtn" onClick={(e) => { createGroupHandler(groupName, users) }}>Create</button>
                </div>
            </div>
        </div>
    )


}