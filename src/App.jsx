import React from 'react'
import './App.css'
import { Provider } from 'react-redux';
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './Login&Register/Login'
import Register from './Login&Register/Register'
import store from './Redux/store';
import Home from './Food/Home';
import UserDetails from './Food/UserDetails';
import FoodItem from './Food/FoodItem';
import Cart from './Food/Cart';
import Delivery from './Food/Delivery';
import About from './Food/About';

const App = () => {
  return (
    <div>
      <Provider store={store}>
        <BrowserRouter>
          <Routes>
            <Route element={<Login />} path='/login'></Route>
            <Route element={<Register />} path='/register'></Route>
            <Route element={<Home/>} path='/home'></Route>
            <Route element={<UserDetails/>} path='/userDetails'></Route>
            <Route element={<FoodItem/>} path='/foodItem'></Route>
            <Route element={<Cart/>} path='/cart'></Route>
            <Route element={<Delivery/>} path='/delivery'></Route>
            <Route element={<About/>} path='/about'></Route>
          </Routes>
        </BrowserRouter>
      </Provider>
    </div>
  )
}

export default App