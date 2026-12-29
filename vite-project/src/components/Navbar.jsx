import React from 'react'
import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <div style={{ backgroundColor: "black", height: "30px", color: "wheat", display: "flex", justifyContent: "space-evenly" }}>
            <Link to="/" >Home</Link>
            <Link to="/about" >About</Link>
            <Link to="/products" >Products</Link>
        </div>
    )
}
    
export default Navbar