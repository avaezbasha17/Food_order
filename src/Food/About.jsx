import React from 'react'
import Nav from './Nav';

const About = () => {
  const user = JSON.parse(localStorage.getItem('user'));

  return (
    <div>
        <Nav data={user}></Nav>
    </div>
  )
}

export default About