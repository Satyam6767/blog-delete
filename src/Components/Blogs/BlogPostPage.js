import React from 'react'
import image1 from "./1.jpeg"
import image2 from "./2.jpg"
import image3 from "./3.jpeg"
import { useParams } from 'react-router-dom'



const blogData = [
    { id: 1, imageurl: image1, title: " 1 How to Actually Change Someone’s Mind: Ask Them This 1 Question", paragraph: "Polarization in America has made family dinners a land mine, torn apart communities, and made enduring election season roughly equivalent to a series of root canals. Now, " },
    { id: 2, imageurl: image2, title: " 2 How to Actually Change Someone’s Mind: Ask Them This 1 Question", paragraph: "Polarization in America has made family dinners a land mine, torn apart communities, and made enduring election season roughly equivalent to a series of root canals. Now, " },
    { id: 3, imageurl: image3, title: " 3 How to Actually Change Someone’s Mind: Ask Them This 1 Question", paragraph: "Polarization in America has made family dinners a land mine, torn apart communities, and made enduring election season roughly equivalent to a series of root canals. Now, " }
]

const BlogPostPage = () => {


    const {id} = useParams()

    const blogpost  = blogData.find(blog => blog.id === parseInt(id))

    if(!blogpost) return  <h1> Blog post not found</h1>
    return (
        <div>
            <h1>{blogpost.title}</h1>
            <img src={blogpost.imageurl} />
            <p>{blogpost.paragraph}</p>
        </div>
    )
}

export default BlogPostPage