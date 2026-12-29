import React from 'react'
import { Navigate, Outlet } from 'react-router-dom';
import Navbar from './Navbar';

const ProtectedLayout = () => {
    const isFormLoggedIn = localStorage.getItem("loginCredentials")
    if (!isFormLoggedIn) {
        return <Navigate to='/login' />
    }
    return (
        <div>
            <Outlet />
        </div>
    )
}

export default ProtectedLayout