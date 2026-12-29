import React from 'react'
import { Link, Outlet } from 'react-router-dom'

const Products = () => {
    return (
        <div style={{ backgroundColor: "darkcyan", display: 'flex', justifyContent: "space-around" }}>
            <Link to='mobiles'>Mobiles</Link>
            <Link to="laptops">Laptops</Link>
            <Link to='monitors'>Monitors</Link>

            <Outlet />
        </div>
    )
}

export default Products