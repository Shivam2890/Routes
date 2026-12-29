import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const LogIn = () => {
    const [emailId, setEmailId] = useState("")
    const [password, setPassword] = useState("")

    const navigate = useNavigate()

    const personalCredtial = { email: "Shivam@gmail.com", password: "123" }

    function formSubmit(e) {
        e.preventDefault()
        if (emailId !== personalCredtial.email && password !== personalCredtial.password) {
            alert("Email or Pass-word is Incorrect")
            return
        }

        localStorage.setItem(`loginCredentials`, JSON.stringify({ emailId, password }))

        navigate('/')
    }


    return (
        <div>
            <form onSubmit={formSubmit}>
                <input type="email" placeholder='Email-Id' value={emailId} onChange={(e) => setEmailId(e.target.value)} />
                <input type="password" placeholder='Password' value={password} onChange={(e) => setPassword(e.target.value)} />
                <input type="submit" value="submit" />
            </form>
        </div>
    )
}

export default LogIn