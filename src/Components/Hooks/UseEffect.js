import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const UseEffect = () => {

    const [number, setnumber] = useState(0)

    const [fname, setfname] = useState("xyz")


    const [json, setjson] = useState([])

    const answer = json.slice(0, 10)
 
  useEffect(()=>{ 
      fetch('https://jsonplaceholder.typicode.com/posts')
      .then(response => response.json())
      .then(data => setjson(data))
  },[])

   

   

  return (
    <div>

    <h1>{number}</h1>
    <button onClick={()=>setnumber(number+1)}>click</button>


    <h1>{fname}</h1>
    <button onClick={()=>setfname("abc")}>click</button>



    <div>
      <h1>{json.length}</h1>


      {
        answer.map( post => (
          <div style={{border:"1px solid black", width:"400px"}}>
            <h1>{post.id}</h1>
            <h2>{post.title}</h2>
            <p>{post.body}</p>
            </div>
        ) )
      }

    </div>




    </div>
  )
}

export default UseEffect