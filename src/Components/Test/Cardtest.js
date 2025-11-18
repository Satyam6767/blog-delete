import React from 'react'

const Cardtest = (props) => {
  return (
    <div style={{border:"1px solid black", width:"300px"}}>
        <h1>this is {props.title}</h1>
        <p>this is {props.para}</p>
      </div>
  )
}

export default Cardtest