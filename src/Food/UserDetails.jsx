import { Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, TextField } from '@mui/material';
import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { addAddress, removeAddress } from '../Redux/action';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const UserDetails = () => {
    const user = JSON.parse(localStorage.getItem('user'))[0];
    const [open, setOpen] = React.useState(false);
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const [house, setHouse] = useState("")
    const [street, setStreet] = useState("")
    const [area, setArea] = useState("")
    const [district, setDistrict] = useState("")
    const [state, setState] = useState("")
    const [pinCode, setPinCode] = useState("")

    const logout = () => {
        localStorage.removeItem('user')
        navigate('/login')
    }

    const back = () => {
        navigate('/home')
    }

    const handleClickOpen = () => {
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
    };

    const saveAddress = () => {
        dispatch(addAddress({ userId: user._id, house, street, area, district, state, pinCode }))
            .then(res => {
                if (res.payload.data1.matchedCount == 1) {
                    user.address.push(res.payload.data._id)
                    user.addressDetails.push(res.payload.data)
                    localStorage.setItem('user', JSON.stringify([user]))
                    handleClose()
                }
            })
            .catch(err => console.log(err))
    }
    return (
        <div className='min-h-screen flex flex-col justify-center items-center'>
            <div className='border-2 p-12 rounded-[24px] border-cyan-400 shadow-[5px_5px_20px_black]'>
                <h1 className='text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl'>Personal Details</h1>
                <div className='mt-8'>
                    <p className='text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl my-4'>Name: {user.name}</p>
                    <p className='text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl my-4'>Email Id: {user.email}</p>
                    <p className='text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl my-4'>Phone Number: {user.phoneNumber}</p>
                </div>
                <div className='my-8'>
                    <div className='flex items-center'>
                        <span className='text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl my-4 mr-4'>Address</span>
                        <button className='rounded-[24px]' onClick={handleClickOpen}>
                            <svg xmlns="http://www.w3.org/2000/svg" className='h-[1em] w-[1em]' viewBox="0 0 512 512"><path d="M362.7 19.3L314.3 67.7 444.3 197.7l48.4-48.4c25-25 25-65.5 0-90.5L453.3 19.3c-25-25-65.5-25-90.5 0zm-71 71L58.6 323.5c-10.4 10.4-18 23.3-22.2 37.4L1 481.2C-1.5 489.7 .8 498.8 7 505s15.3 8.5 23.7 6.1l120.3-35.4c14.1-4.2 27-11.8 37.4-22.2L421.7 220.3 291.7 90.3z" /></svg>
                        </button>
                    </div>
                    <div>
                        {(user.addressDetails.length > 0) && (
                            user.addressDetails.map((x) => {
                                const removeAddresses = () => {
                                    dispatch(removeAddress({ id: x._id, userId:user._id }))
                                        .then(res =>{
                                            if(res.payload==true){                                                
                                                user.address = user.address.filter(id => id !== x._id);
                                                user.addressDetails = user.addressDetails.filter(addr => addr._id !== x._id);
                                                localStorage.setItem('user', JSON.stringify([user]))
                                                navigate('/userDetails')
                                            }
                                        })
                                        .catch(err => console.log(err))
                                }
                                return (
                                    <div className='flex flex-col border-2 p-[1em] rounded-[24px] shadow-lg my-[2em]' key={x._id}>
                                        <span>{x.house}</span>
                                        <span>{x.street}</span>
                                        <span>{x.area}</span>
                                        <span>{x.district} {x.state}</span>
                                        <span>{x.pinCode}</span>
                                        <button className='bg-red-600 bg-opacity-50 rounded-2xl' onClick={removeAddresses}>Remove</button>
                                    </div>
                                )
                            })
                        )}
                    </div>
                </div>
                <div className='mt-8 space-x-4'>
                    <button onClick={logout} className='px-4 py-2 rounded-lg bg-yellow-300 text-lg sm:text-xl'>Logout</button>
                    <button onClick={back} className='px-4 py-2 rounded-lg bg-yellow-300 text-lg sm:text-xl'>Back</button>
                </div>
            </div>

            <Dialog
                open={open}
                onClose={handleClose}
                aria-labelledby="alert-dialog-title"
                aria-describedby="alert-dialog-description"
            >
                <DialogTitle id="alert-dialog-title">
                    <h1 className='px-16 text-center text-2xl'>Add Address</h1>
                </DialogTitle>
                <DialogContent>
                    <DialogContentText id="alert-dialog-description">
                        <div className='my-4 flex flex-col'>
                            <TextField name={house} onChange={(e) => setHouse(e.target.value)} sx={{ my: 2 }} id="outlined-basic" label="House No/ Office Name" variant="outlined" />
                            <TextField name={street} onChange={(e) => setStreet(e.target.value)} sx={{ my: 2 }} id="outlined-basic" label="Street" variant="outlined" />
                            <TextField name={area} onChange={(e) => setArea(e.target.value)} sx={{ my: 2 }} id="outlined-basic" label="Area" variant="outlined" />
                            <TextField name={district} onChange={(e) => setDistrict(e.target.value)} sx={{ my: 2 }} id="outlined-basic" label="District" variant="outlined" />
                            <TextField name={state} onChange={(e) => setState(e.target.value)} sx={{ my: 2 }} id="outlined-basic" label="State" variant="outlined" />
                            <TextField name={pinCode} onChange={(e) => setPinCode(e.target.value)} sx={{ my: 2 }} id="outlined-basic" label="Pin Code" variant="outlined" />
                        </div>
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleClose}>Cancel</Button>
                    <Button onClick={saveAddress} autoFocus>
                        Save
                    </Button>
                </DialogActions>
            </Dialog>
            <ToastContainer />
        </div>


    )
}

export default UserDetails