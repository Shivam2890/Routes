import axios from 'axios'
import React, { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'

function Login() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    // const personalCredentials = { email: "shivam@gmail.com", password: "123" }

    const navigate = useNavigate()

    async function handleSubmit(e) {
        e.preventDefault()
        // if (personalCredentials.email !== email || personalCredentials.password !== password) {
        //     navigate("/login")
        // }

        try {

            // syd idar pr credentail mein email password ke sath mein header mein authrouization mein `bearer ${token}` add krana hai
            const userData = await axios.post("http://localhost:4000/login", { email: email, password: password })

            console.log(userData.data.message == "ok", 'response ')
            if (userData.data.message == "ok") {
                console.log(userData, "data form frontend")

                //i did't check the proper data comming fomr the backend
                const accessToken = userData.data.accessToken
                const refreshToken = userData.data.refreshToken

                localStorage.setItem("refresh-token", refreshToken)
                localStorage.setItem("access-token", accessToken)
                localStorage.setItem(`loginCredentials`, JSON.stringify(userData.data.userDetails))
                navigate('/')
            }
        } catch (error) {
            // console.log(error, 'eerror')
            alert("user not exists with this email id")

        }



    }
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input type="email" placeholder='Email' value={email} onChange={(e) => setEmail(e.target.value)} />
                <input type="password" placeholder='Password' value={password} onChange={(e) => setPassword(e.target.value)} />
                <input type="submit" value='login' />
            </form>
            <button onClick={() => navigate("/signup")}>Sign Up</button>
        </div>
    )
}

export default Login