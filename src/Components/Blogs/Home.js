import React, { useState } from 'react'
import BlogCard from './BlogCard'
import image1 from "./1.jpeg"
import image2 from "./2.jpg"
import image3 from "./3.jpeg"

import './style.css'


const Home = () => {


  const [blogs] = useState([
    {id:1, imageurl:image1, title:" 1 How to Actually Change Someone’s Mind: Ask Them This 1 Question", paragraph:"Polarization in America has made family dinners a land mine, torn apart communities, and made enduring election season roughly equivalent to a series of root canals. Now, "},
    {id:2, imageurl:image2, title:" 2 How to Actually Change Someone’s Mind: Ask Them This 1 Question", paragraph:"Polarization in America has made family dinners a land mine, torn apart communities, and made enduring election season roughly equivalent to a series of root canals. Now, "},
    {id:3, imageurl:image3, title:" 3 How to Actually Change Someone’s Mind: Ask Them This 1 Question", paragraph:"Polarization in America has made family dinners a land mine, torn apart communities, and made enduring election season roughly equivalent to a series of root canals. Now, "}
  ])


  const change={
    color:"red",
    backgroundColor:"yellow"
  }

  return (
    <div>
      {/* <h1 style={{
        color:"red", 
        backgroundColor:"yellow",
        border:"1px solid red"
        }} >Blogs Website</h1> */}

        {/* <h1 style={change} >blog</h1>
        <h1 style={change}>website</h1> */}

       <h1 className="head container">hello</h1>
      {
        blogs.map(blog => (
          <BlogCard 

          key={blog.id}
          imageurl={blog.imageurl}
          title = {blog.title}
          paragraph = {blog.paragraph}
          id={blog.id}
          />
        ))
      }
       
    </div>
  )
}

export default Home











