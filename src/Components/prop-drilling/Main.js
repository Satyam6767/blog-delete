import React from 'react'
import Child1 from "./Child1"

const Main = () => {

    let firstname = "satyam"

  return (
    <div>
        <Child1 firstname={firstname}/>
    </div>
  )
}

export default Main