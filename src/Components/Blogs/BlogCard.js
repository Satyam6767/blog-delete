import React from 'react'
import { Link } from 'react-router-dom'


const BlogCard = ({imageurl, title, id, paragraph}) => {
  return (
    <div>
        <img src={imageurl} />
        <h1>{title}</h1>
        <p>{paragraph}</p>
        <Link to={`/blog/${id}`}>Read more</Link>
    </div>
  )
}

export default BlogCard