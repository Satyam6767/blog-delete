import React from 'react'
import Child3 from "./Child3"

const Child2 = ({firstname}) => {
  return (
    <div>
        <Child3 firstname={firstname} />
    </div>
  )
}

export default Child2