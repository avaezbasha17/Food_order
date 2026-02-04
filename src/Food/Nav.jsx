import React from 'react'
import { Link, useNavigate } from 'react-router-dom';

const Nav = (props) => {
    const user = props.data;
    const navigate = useNavigate()
    return (
        <nav className='h-16 border-b-2 flex items-center shadow-lg'>
            <div className='w-1/3 pl-4'>
                <span className='text-2xl'>Food Order</span>
            </div>
            <div className='w-1/3 flex justify-center'>
                <Link to="/home"><span className='px-4 text-[1.1em] hover:text-red-400'>Home</span></Link>
                <Link to="/cart"><span className='px-4 text-[1.1em] hover:text-red-400'>Cart</span></Link>
                <Link to="/delivery"><span className='px-4 text-[1.1em] hover:text-red-400'>Delivery</span></Link>
                <Link to="/about"><span className='px-4 text-[1.1em] hover:text-red-400'>About</span></Link>
            </div>
            <div className='w-1/3 flex justify-end pr-4'>
                <button className='flex items-center' onClick={() => navigate('/userDetails')}>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" height={20} className='mr-2'>
                        <path d="M224 256A128 128 0 1 0 224 0a128 128 0 1 0 0 256zm-45.7 48C79.8 304 0 383.8 0 482.3C0 498.7 13.3 512 29.7 512H418.3c16.4 0 29.7-13.3 29.7-29.7C448 383.8 368.2 304 269.7 304H178.3z" />
                    </svg>
                    <span className='text-lg'>{user[0].name}</span>
                </button>
            </div>
        </nav>


    )
}

export default Nav