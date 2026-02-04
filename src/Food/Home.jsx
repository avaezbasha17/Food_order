import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Nav from './Nav';
import Carousel from './Carousel';
import { fetchFood } from '../Redux/action';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const dispatch = useDispatch()
  const user = JSON.parse(localStorage.getItem('user'));
  const [restaurant, setRestaurant] = useState([])
  const navigator = useNavigate()

  const images = [
    {
      imgPath:
        'https://img.freepik.com/free-photo/restaurant-interior_1127-3394.jpg?ga=GA1.1.538880034.1699710212&semt=sph',
    },
    {
      imgPath:
        'https://img.freepik.com/free-photo/restaurant-interior_1127-3392.jpg?ga=GA1.1.538880034.1699710212&semt=sph',
    },
    {
      imgPath:
        'https://img.freepik.com/free-photo/restaurant-hall-with-red-brick-walls-wooden-tables-pipes-ceiling_140725-8504.jpg?ga=GA1.1.538880034.1699710212&semt=sph',
    },
  ];

  const fooditem = [
    {
      name: "Burger",
      imgPath: 'https://img.freepik.com/free-psd/fresh-beef-burger-isolated-transparent-background_191095-9023.jpg?ga=GA1.1.538752545.1719400789&semt=sph'
    },
    {
      name: "Pizza",
      imgPath: 'https://img.freepik.com/free-psd/pictou-county-pizza-isolated-transparent-background_191095-32844.jpg?ga=GA1.1.538752545.1719400789&semt=sph'
    },
    {
      name: "Shake",
      imgPath: 'https://img.freepik.com/free-psd/delicious-chocolate-sundae-isolated-transparent-background_191095-9321.jpg?ga=GA1.1.538752545.1719400789&semt=sph'
    },
    {
      name: "Ice_Cream",
      imgPath: 'https://img.freepik.com/free-photo/delicious-ice-cream-with-topping_23-2150735486.jpg?ga=GA1.1.538752545.1719400789&semt=ais_user'
    }
  ]

  useEffect(() => {
    console.log(user);
    dispatch(fetchFood())
      .then(res => {
        setRestaurant(res.payload)
      })
      .catch(err => console.log(err))
  }, [])


  return (
    <div>
      <Nav data={user}></Nav>
      <Carousel></Carousel>
      <div className='my-[2em] mx-[1em] py-[2em] rounded-[16px] shadow-lg'>
        <span className='font-bold mx-[1em] text-[2em] mb-[1em]'>What's on your mind?</span>
        <div className='flex justify-center'>
          {fooditem.map((item, index) => (
            <div key={index} className='p-[0.5em]'>
              <button onClick={()=>{navigator('/foodItem',{state:item.name})}} className='flex flex-col items-center px-[1.5em]'>
                <img className='h-[6em] rounded-full w-[6em] mix-blend-color-burn' src={`${item.imgPath}`} alt="" />
                <span className='font-bold'>{item.name}</span>
              </button>
            </div>
          ))}
        </div>
      </div>
      <div className='my-[2em]  mx-[1em] py-[2em] rounded-[16px] shadow-lg'>
        <h1 className='text-[2em] font-bold mb-[1em] mx-[1em]'>Restaurants with online food delivery</h1>
        <div className='flex justify-center items-center'>
          {restaurant.map((restaurant, index) => {
            let img = images[index].imgPath;
            const resto = () => {
              console.log(restaurant["Restaurant Name"]);
            }
            return (
              <div key={index} className='mx-[2em] text-center rounded-[16px]'>
                <button onClick={resto}>
                  <img className='aspect-[3/2] h-[10em] rounded-[16px]' src={`${img}`} alt="" />
                  <div className='flex justify-between'>
                    <h1 className='text-[1.2em] my-[0.1em] font-bold'>{restaurant["Restaurant Name"]}</h1>
                    <div className='flex mx-[1em] my-[0.4em]'>
                      <svg width="25" height="25" viewBox="0 0 20 20" fill="none" role="img" aria-hidden="true" strokeColor="rgba(2, 6, 12, 0.92)" fillColor="rgba(2, 6, 12, 0.92)"><circle cx="10" cy="10" r="9" fill="url(#StoreRating20_svg__paint0_linear_32982_71567)"></circle><path d="M10.0816 12.865C10.0312 12.8353 9.96876 12.8353 9.91839 12.865L7.31647 14.3968C6.93482 14.6214 6.47106 14.2757 6.57745 13.8458L7.27568 11.0245C7.29055 10.9644 7.26965 10.9012 7.22195 10.8618L4.95521 8.99028C4.60833 8.70388 4.78653 8.14085 5.23502 8.10619L8.23448 7.87442C8.29403 7.86982 8.34612 7.83261 8.36979 7.77777L9.54092 5.06385C9.71462 4.66132 10.2854 4.66132 10.4591 5.06385L11.6302 7.77777C11.6539 7.83261 11.706 7.86982 11.7655 7.87442L14.765 8.10619C15.2135 8.14085 15.3917 8.70388 15.0448 8.99028L12.7781 10.8618C12.7303 10.9012 12.7095 10.9644 12.7243 11.0245L13.4225 13.8458C13.5289 14.2757 13.0652 14.6214 12.6835 14.3968L10.0816 12.865Z" fill="white"></path><defs><linearGradient id="StoreRating20_svg__paint0_linear_32982_71567" x1="10" y1="1" x2="10" y2="19" gradientUnits="userSpaceOnUse"><stop stop-color="#21973B"></stop><stop offset="1" stop-color="#128540"></stop></linearGradient></defs></svg>
                      <span className='mx-[0.3em] pt-[-2px] font-bold'>{restaurant['Delivery Rating']}</span>
                    </div>
                  </div>
                </button>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default Home