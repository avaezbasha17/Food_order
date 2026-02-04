import React, { useEffect } from 'react'
import Nav from './Nav'
import { useLocation } from 'react-router-dom';

const Delivery = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  const location = useLocation()
  const obj = location.state
  useEffect(()=>{
    console.log(obj);
  },[])
  return (
    <div>
        <Nav data={user}></Nav>
    </div>
  )
}

export default Delivery