import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
export const Navbar = () => {

  // const navigate = useNavigate();
  // const handleClick= ()=>{
  //   // Any API call
  //   navigate("/user")
  // }
  return (
    <div>
        <Link to="/">Home</Link>
        {/* <li onClick={handleClick}>Users</li> */}
        <Link to="/user">User</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
    </div>
  )
}
