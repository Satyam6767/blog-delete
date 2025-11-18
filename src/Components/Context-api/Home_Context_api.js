import React, { createContext } from 'react'
import First from "./First"



const data = createContext()

const Home_Context_api = () => {

    let name = "satyam"


  return (
    <data.Provider value={name}>
        <First />
    </data.Provider>
  )
}

export default Home_Context_api
export {data}