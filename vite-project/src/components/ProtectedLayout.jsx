import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import Navbar from './Navbar'

const ProtectedLayout = () => {

    const isUserLoggedIn = localStorage.getItem(`loginCredentials`)
    console.log(isUserLoggedIn,'data from local storage')
    if (!isUserLoggedIn) {
        return <Navigate to='/login' />
    }

    return (
        <div>
            {/* {children} */}
            <Navbar />
            <Outlet />
        </div>
    )
}

export default ProtectedLayout