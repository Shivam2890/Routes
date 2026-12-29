import axios from 'axios'
import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
// import { blogs } from '../data/blogs'
import { Link } from 'react-router-dom'
import api from '../pages/api'

function Blogs() {

    const [blogs, setBlogs] = useState([])
    const [blogsCount, setBlogsCount] = useState(Number)

    async function getBlogsData() {
        // const localStorageData = JSON.parse(localStorage.getItem("loginCredentials"))
        // const token = localStorageData.token
        // console.log(token)
        try {
            // const data = await axios("http://localhost:4000/blogs", {
            //     headers: {
            //         Authorization: `Bearer ${token}`
            //     }
            // })
            // const data = await api.get('/blogs', {
            //     headers: {
            //         Authorization: `Bearer ${token}`
            //     }
            // })
            const data = await api.get('/blogs')
            setBlogs(data.blogs)
        } catch (error) {
            console.log(error)
        }
    }


    async function getBlogsCount() {
        // 1- get token form localStorage
        // const localStorageData = JSON.parse(localStorage.getItem("loginCredentials"))
        // const token = localStorageData.token
        // 2- call api and tag token in header
        try {
            const blogscount = await api.get('/getBlogsCount')
            // setBlogsCount(blogsCount)
            // console.log(blogscount)

        } catch (error) {
            console.log(error)
        }
    }

    // console.log(blogsCount)

    useEffect(() => {
        getBlogsData()
        getBlogsCount()
    }, [])

    return (
        <div className='flex flex-wrap justify-around gap-5 bg-slate-800'>

            {blogs.map((item) => {
                return <div key={item.id}>
                    <div className=" bg-neutral-primary-soft block max-w-sm p-6 border border-default rounded-base shadow-xs">
                        <h5 className="mb-3 text-2xl font-semibold tracking-tight text-heading leading-8">{item.author}</h5>
                        <p className="text-body mb-6">{item.heading}</p>
                        <p className="text-body mb-6">{item.description}</p>
                        <Link to={`/read-blog/${item.id}`} className="inline-flex items-center text-white bg-brand box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none">
                            Read more
                            <svg className="w-4 h-4 ms-1.5 rtl:rotate-180 -me-0.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 12H5m14 0-4 4m4-4-4-4" /></svg>
                        </Link>
                    </div>
                </div>
            })}
        </div>
    )
}

export default Blogs