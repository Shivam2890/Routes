import axios from 'axios'
import React from 'react'
import api from '../pages/api'

const BlogsCount = () => {

    async function getBlogsCount() {
        const localStorageData = JSON.parse(localStorage.getItem("loginCredentials"))
        const token = localStorageData.token
        const blogscount = await api('/blogscount', {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })


    }
    return (
        <div>BlogsCount
            <button>Get Blogs Count</button>
        </div>
    )
}

export default BlogsCount