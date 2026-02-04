import React, { useEffect, useState } from 'react'
import Nav from './Nav'
import { useDispatch } from 'react-redux';
import { getCart, removeCart } from '../Redux/action';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
    const user = JSON.parse(localStorage.getItem('user'));
    const navigate = useNavigate()
    const [open, setOpen] = useState(false)
    const [food, setFood] = useState([])
    const dispatch = useDispatch()
    const [cart, setCart] = useState()
    const [total, setTotal] = useState(0)

    const handleClickOpen = () => {
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
    };

    useEffect(() => {
        user.map((x) => {
            setCart(x.cart)
            dispatch(getCart(x.cart))
                .then(res => setFood(res.payload))
                .catch(err => console.log(err))
        })
    }, [])

    useEffect(() => {
        const calculateTotal = () => {
            let newTotal = 0;
            food.forEach(ele => {
                const cartItem = cart.find(item => item.id === ele._id);
                if (cartItem) {
                    newTotal += ele[`Prices`] * cartItem.count;
                }
            });
            setTotal(newTotal);
        };
        calculateTotal();
    }, [food, cart]);

    const delivery = () => {
        if (user[0].address.length === 0) {
            toast.info('Go to profile and update the address');
        } else {
            setOpen(true);
        }
    };

    return (
        <div>
            <Nav data={user}></Nav>
            <div className='my-8 md:rounded-2xl md:shadow-xl md:px-8 flex flex-col mx-4 md:mx-8'>
                <h1 className='font-bold text-3xl md:text-5xl mb-4'>Your Cart</h1>
                <div className='my-4'>
                    {food.map((ele) => {
                        const removeFood = () => {
                            dispatch(removeCart({ id: ele._id, userId: user[0]._id }))
                                .then(res => {
                                    user[0].cart = user[0].cart.filter(x => x.id !== ele._id);
                                    localStorage.setItem('user', JSON.stringify(user))
                                    let updatedFood = food.filter((item) => item._id !== ele._id);
                                    setFood(updatedFood);
                                })
                                .catch(err => console.log(err));
                        }
                        return (
                            <div key={ele._id} className='shadow-2xl my-4 md:mx-4 flex p-4 md:p-8 rounded-lg flex-wrap'>
                                <div className='w-full md:w-3/5 flex flex-col mb-4 md:mb-0'>
                                    <span className='font-bold text-xl'>{ele[`Item Name`]}</span>
                                    <span>Restaurant Name: <span className='font-bold'>{ele[`Restaurant Name`]}</span></span>
                                </div>
                                <div className='w-full md:w-2/5 flex flex-col justify-center items-center mb-4 md:mb-0'>
                                    <span>Price: <span className='font-bold'>₹{ele[`Prices`]}</span></span>
                                    <span>Quantity: <span className='font-bold'>{cart.find(x => x.id === ele._id)?.count || 0}</span></span>
                                </div>
                                <div className='w-full md:w-1/10 flex justify-center items-center mb-4 md:mb-0'>
                                    <span>Total: <span className='font-bold'>₹{ele[`Prices`] * (cart.find(x => x.id === ele._id)?.count || 0)}</span></span>
                                </div>
                                <div className='w-full md:w-1/10 flex justify-center'>
                                    <button onClick={() => removeFood(ele)} className='bg-red-500 text-white font-bold bg-opacity-75 rounded-full px-8'>Remove</button>
                                </div>
                            </div>
                        )
                    })}
                </div>
                <div className='my-4 border-2 mx-4 md:mx-8 flex justify-evenly py-4 md:py-8 shadow-2xl rounded-2xl'>
                    <span className='text-xl md:text-2xl font-bold'>Total Amount: ₹{total}</span>
                    <button className='bg-lime-600 text-white font-bold bg-opacity-75 rounded-full px-8' onClick={delivery}>Delivery</button>
                </div>
            </div>
            <Dialog open={open} onClose={handleClose}>
                <DialogTitle className='text-center'><h1 className='font-bold text-[2em]'>Select Address</h1></DialogTitle>
                <DialogContent>
                    <DialogContentText className='flex '>
                        {user[0].addressDetails.map((x, index) => {
                            const deliveryCart = () => {
                                navigate('/delivery', {
                                    state: {
                                        addressId: x._id,
                                        food ,
                                        cart
                                    }
                                });
                            }
                            return(
                                <button className='border-2 p-[1em] rounded-xl shadow-xl m-[1em]' key={index} onClick={deliveryCart}>
                                    <div className='flex flex-col'>
                                        <span>{x.house}</span>
                                        <span>{x.street}</span>
                                        <span>{x.area}</span>
                                        <span>{x.district}</span>
                                        <span>{x.state}</span>
                                        <span>{x.pinCode}</span>
                                    </div>
                                </button>
                            )
                        })}
                    </DialogContentText>
                </DialogContent>
            </Dialog>
            <ToastContainer />
        </div>

    )
}

export default Cart