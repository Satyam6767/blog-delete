import React from 'react'
import equityimage from './02-Equities.jpg'

const Card = (props) => {


  
  return (
    <div>
        {/* <img src={equityimage}/>  */}
        <img src={props.imageurl} />
        <h1>Name: {props.name}</h1>
        <p>address: {props.address}</p>
        <button>know more</button> 
    </div>
  )
}

export default Card










