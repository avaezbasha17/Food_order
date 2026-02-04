import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { fetchUserEmailorPhone } from '../Redux/action';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Login = () => {
    const [emailPhone, setEmailPhone] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const navigate = useNavigate();
    const dispatch = useDispatch();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^\d{10}$/;

    const fetchUser = (data, type) => {
        if (password === "") {
            toast.error('Enter the password');
            return;
        }

        dispatch(fetchUserEmailorPhone(data, type))
            .then(res => {
                if (res.payload.length === 0) {
                    toast.error(type === "email" ? 'Email ID not found' : 'Phone Number not found');
                    return;
                }
                if (res.payload[0].password === password) {
                    toast.success('Login Successful');
                    setTimeout(() => {
                        navigate('/home');
                    }, 5000);
                } else {
                    toast.error('Password does not match');
                }
            })
            .catch(err => console.log(err));
    }

    const submit = () => {
        if (emailPhone === "") {
            toast.error('Enter Email or Phone number');
            return;
        }

        if (emailRegex.test(emailPhone)) {
            fetchUser(emailPhone, "email");
        } else if (phoneRegex.test(emailPhone)) {
            fetchUser(emailPhone, "phoneNumber");
        } else {
            toast.error('Incorrect Email or Phone number');
        }
    }

    return (
        <div className='h-screen flex justify-end items-center bg-black bg-cover bg-left' style={{ backgroundImage: `url('https://img.freepik.com/free-photo/front-view-cooked-bell-peppers-with-ground-meat-inside-grey-background-meal-food-meat-vegetable-cooking_140725-74280.jpg?ga=GA1.1.538752545.1719400789&semt=ais_user')` }}>
            <div className="bg-black bg-opacity-15 rounded-lg p-8 md:p-12 lg:w-1/3 md:w-1/2 w-full mx-4">
                <h1 className='text-black text-4xl md:text-5xl lg:text-6xl font-mono text-center'>Login</h1>
                <div className='flex flex-col mt-8 md:mt-10'>
                    <label htmlFor="emailPhone" className='text-black font-serif'>Email or Phone</label>
                    <input id="emailPhone" type="text" className='w-full rounded-3xl h-10 p-4 mt-2' placeholder='Enter Email or Phone' value={emailPhone} onChange={(e) => setEmailPhone(e.target.value)} />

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
                        If you're not registered,
                        <Link className='text-yellow-400 ml-1' to='/register'>Register Here</Link>
                    </span>
                    <button className='bg-white text-black mt-4 p-2 w-full rounded-3xl hover:bg-rose-200 hover:shadow-md' onClick={submit}>Submit</button>
                </div>
            </div>
            <ToastContainer />
        </div >
    )
}

export default Login;
