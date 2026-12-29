import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'

const LoginProtectedLayout = () => {
    const isUserLoggedIn = localStorage.getItem('loginCredentials')
    if (isUserLoggedIn) {
        return <Navigate to='/' />
    }
    return (
        <div>
            <Outlet />
        </div>
    )
}

export default LoginProtectedLayout