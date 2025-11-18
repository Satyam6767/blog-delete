import React from 'react'
import {data} from "./Home_Context_api"

const Third = () => {
  return (
    <data.Consumer>
        {
            (name)=>{
                return (
                    <h1>{name} from last child</h1>
                )
            }
        }
    </data.Consumer>
  )
}

export default Third