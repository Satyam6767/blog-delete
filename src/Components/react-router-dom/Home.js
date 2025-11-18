import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Navbar from './Navbar'

const Home = () => {

  const navigate = useNavigate()

  function handleclick(){
    navigate("/about")
  }
  return (
    <>
    <div>this is from react router dom page</div>



<button onClick={handleclick}>Click to open about page</button>
    <Navbar />


    </>


  )
}

export default Home