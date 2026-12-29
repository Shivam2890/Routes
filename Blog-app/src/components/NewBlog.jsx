import React, { useState } from 'react'
import { blogs } from '../data/blogs'

function NewBlog() {
    const [blog, setBlog] = useState(blogs);
    const [data, setData] = useState(
        {
            id: blog.length + 1,
            author: "",
            heading: "",
            description: "",
            body: ""
        }
    )
    // console.log(data)

    function handleSubmit(e) {
        e.preventDefault()

        // if(!data.author || !data.heading || !data.description || !data.body){
        //     return
        // }

        setBlog((pre) => ([...pre, data]));
        setData((pre) => ({ ...pre, author: "", heading: "", description: "", body: "", id: blog.length + 2 }));
        blogs.push(data)
    }

    // function myAdd(e) {
    //     e.preventDefault()

    //     blogs.push(data)
    //     console.log(blogs, "MERA BOLGS")
    // }
    // console.log(blog)
    return (
        <div className='bg-slate-800'>
            <form onSubmit={handleSubmit}>
                <input type="text" placeholder='Author' value={data.author}
                    onChange={(e) => setData(prev => ({ ...prev, author: e.target.value }))} />
                <input type="text" placeholder='Heading' value={data.heading}
                    onChange={(e) => setData(prev => ({ ...prev, heading: e.target.value }))} />
                <input type="text" placeholder='Description' value={data.description}
                    onChange={(e) => setData(prev => ({ ...prev, description: e.target.value }))} />
                <input type="text" placeholder='Type Your Blog' value={data.body}
                    onChange={(e) => setData(prev => ({ ...prev, body: e.target.value }))} />

                <input type="submit" value="submit" />
            </form>
        </div>
    )
}

export default NewBlog