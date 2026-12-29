import React from 'react'
import { NavItems as item } from '../data/nav'
import { Link } from 'react-router-dom'

function Navbar() {
    return (
        <div className='bg-slate-900 text-white flex justify-between items-center scroll-px-28 cursor-pointer px-8 py-4'>
            {item.map((item, index) => {
                return <div key={index}>
                    <Link to={item.route}>{item.label}</Link>
                </div>
            })}
        </div>
    )
}

export default Navbar