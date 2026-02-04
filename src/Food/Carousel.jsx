import React, { useState } from 'react'
import { autoPlay } from 'react-swipeable-views-utils';
import SwipeableViews from 'react-swipeable-views';
import { useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';


const Carousel = () => {
    const AutoPlaySwipeableViews = autoPlay(SwipeableViews);
    const theme = useTheme();
    const [activeStep, setActiveStep] = useState(0)
    const handleStepChange = (step) => {
        setActiveStep(step);
    };
    const images = [
        {
            imgPath:
                'https://www.foodandwine.com/thmb/QRYKO8zoBeWhLCvkxuTgOo8zu0s=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/Chicken-Biryani-FT-RECIPE0823-9d51c6e665ec4c9daa45162841e2f034.jpg',
        },
        {
            imgPath:
                'https://img.freepik.com/free-photo/grilled-meat-plate-with-vegetables-salad-generative-ai_188544-8410.jpg?semt=ais_hybrid',
        },
        {
            imgPath:
                'https://img.freepik.com/premium-photo/delicious-pepperoni-pizza-pizza-pan-perfect-foodrelated-projects_153912-161863.jpg?ga=GA1.1.538880034.1699710212&semt=sph',
        },
        {
            imgPath:
                'https://img.freepik.com/free-photo/close-up-appetizing-ramadan-meal_23-2151182446.jpg?semt=ais_hybrid',
        },
    ];
    return (
<AutoPlaySwipeableViews
    axis={theme.direction === 'rtl' ? 'x-reverse' : 'x'}
    index={activeStep}
    onChangeIndex={handleStepChange}
    enableMouseEvents
    className='rounded-b-[16px]'
>
    {images.map((step, index) => (
        <div key={index}>
            {Math.abs(activeStep - index) <= 2 ? (
                <Box
                    component="img"
                    className="h-80 sm:h-72 md:h-80 lg:h-96 xl:h-96 w-full object-cover"
                    src={step.imgPath}
                    alt={step.label}
                />
            ) : null}
        </div>
    ))}
</AutoPlaySwipeableViews>

    )
}

export default Carousel