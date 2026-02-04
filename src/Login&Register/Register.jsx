import React, { useEffect, useState } from 'react'
import registerPage from '../img/registerPage.jpg'
import { Link, useNavigate } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';
import { addUsers, fetchUserEmailAndPhone } from '../Redux/action';
import { useDispatch } from 'react-redux';

const Register = () => {
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [phoneNumber, setPhoneNumber] = useState(null)
    const [password, setPassword] = useState("")
    const [showPassword, setShowPassword] = useState(false);
    const dispatch = useDispatch()
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^\d{10}$/;
    const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    const navigation = useNavigate()

    const fetchEmailAndPhone = (email, phone) => {
        dispatch(fetchUserEmailAndPhone({email, phone}))
            .then(res => {
                if (res.payload.length == 0) {
                    const payload = { name, email, password, phoneNumber }
                    dispatch(addUsers(payload))
                        .then(res => {
                            navigation("/login")
                        })
                        .catch(err => console.log(err))
                }else{
                    const arr = res.payload;
                    arr.map((x)=>{
                        if(x.email==email) return alert(`Email-ID is already Exist`)
                            console.log("data got",res.payload);
                        if(x.phoneNumber==phoneNumber) return alert(`Phone Number is already Exist`)
                    })
                }
            })
            .catch(err => console.log(err))
    }

    const submit = () => {
        if (name == "" || email == "" || phoneNumber == null || password == "") {
            alert("All filed are required")
        } else {
            if (!phoneRegex.test(phoneNumber) || phoneNumber.length > 10) return alert('Invalid Phone Number')
            if (!emailRegex.test(email)) return alert('Invalid Email ID')
            if (!passwordRegex.test(password)) return alert('Password should contain upper case letter, special character, number and limit is above 8')
            fetchEmailAndPhone(email, phoneNumber)
        }
    }

    return (
        <div className='h-screen flex justify-center items-center bg-cover bg-left' style={{ backgroundImage: `url(${registerPage})` }}>
            <div className='bg-slate-700 bg-opacity-30 rounded-lg p-[2em] md:p-12 lg:w-1/3 md:w-1/2 w-full mx-4'>
                <h1 className='text-black text-4xl md:text-5xl lg:text-6xl text-center'>Register</h1>
                <div className='flex flex-col mt-8 md:mt-10'>
                    <label htmlFor="name" className='text-black font-serif'>Name</label>
                    <input id="name" type="text" className='w-full rounded-3xl h-10 p-4 mt-2' placeholder='Enter Name' value={name} onChange={(e) => setName(e.target.value)} />

                    <label htmlFor="email" className='text-black font-serif mt-4'>Email</label>
                    <input id="email" type="text" className='w-full rounded-3xl h-10 p-4 mt-2' placeholder='Enter Email' value={email} onChange={(e) => setEmail(e.target.value)} />

                    <label htmlFor="phone" className='text-black font-serif mt-4'>Phone Number</label>
                    <input id="phone" type='number' className='w-full rounded-3xl h-10 p-4 mt-2' placeholder='Enter phone' value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} />

                    <label htmlFor="password" className='text-black font-serif mt-4'>Password</label>
                    <div className='relative w-full'>
                        <input
                            id="password"
                            type={showPassword ? "text" : "password"}
                            className='w-full rounded-3xl h-10 p-4 mt-2'
                            placeholder='Enter Password'
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                        <span className='absolute right-3 top-[0.9rem] text-black cursor-pointer' onClick={() => setShowPassword(!showPassword)}>
                            <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} />
                        </span>
                    </div>
                    <span className='text-black font-serif mt-4'>
                        If you already have an account, Please
                        <Link className='text-yellow-200 ml-1' to='/login'>Login Here</Link>
                    </span>
                    <button className='bg-white text-black mt-4 p-2 w-full rounded-3xl hover:bg-yellow-400 hover:text-white hover:shadow-md' onClick={submit}>Submit</button>
                </div>
            </div>
        </div>

    )
}

export default Register