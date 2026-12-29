import React from 'react'
import { useParams } from 'react-router-dom'
import { blogs } from '../data/blogs'
import RouteFallbackComponent from './RouteFallbackComponent'

function ReadBlog() {


    const { id } = useParams()
    const blog = blogs.filter((blog) => blog.id == id)[0]

    return (
        <div>
            {blog ? <div>
                <h1>{blog.heading}</h1>
                <h1>{blog.description}</h1>
                <h1>{blog.body}</h1>
                <h1>{blog.author}</h1>
            </div> : <RouteFallbackComponent />}
        </div>
    )
}

export default ReadBlog