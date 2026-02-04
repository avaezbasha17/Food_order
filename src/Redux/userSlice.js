import { createSlice } from "@reduxjs/toolkit";
const initialState = {
    name: "User",
    loading: false,
    user: [],
    addUsers:[],
    error: '',
    food:[],
    foodItem:'',
    singleFood:[],
    addCart:[],
    cart:[],
    removeCart:[],
    address:[]
};

const userSlice = createSlice({
    name: 'User',
    initialState,
    reducers: {
        fetchUserEmailOrPhoneRequest: (state) => {
            state.loading = true;
        },
        fetchUserEmailOrPhoneSuccess: (state, action) => {
            state.loading = false;
            localStorage.setItem("user",JSON.stringify(action.payload))
            state.user = action.payload;
        },
        fetchUserEmailOrPhoneFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
        fetchUserEmailAndPhoneRequest: (state) => {
            state.loading = true;
        },
        fetchUserEmailAndPhoneSuccess: (state, action) => {
            state.loading = false;
            state.user = action.payload;
        },
        fetchUserEmailAndPhoneFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
        addUsersRequest: (state) =>{
            state.loading=true;
        },
        addUsersSuccess:(state,action)=>{
            state.loading=false;
            state.addUsers=action.payload; 
        },
        addUsersFailure:(state,action)=>{
            state.loading=false;
            state.error= action.payload
        },
        fetchFoodRequest:(state)=>{
            state.loading=true;
        },
        fetchFoodSuccess:(state,action)=>{
            state.loading=false;
            state.food=action.payload;
        },
        fetchFoodFailure:(state,action)=>{
            state.loading=false;
            state.error=action.payload
        },
        fetchFoodItemRequest:(state)=>{
            state.loading=true;
        },
        fetchFoodItemSuccess:(state,action)=>{
            state.loading=false;
            state.foodItem=action.payload;
        },
        fetchFoodItemFailure:(state,action)=>{
            state.loading=false;
            state.error=action.payload;
        },
        fetchSingleFoodItemRequest:(state)=>{
            state.loading=true;
        },
        fetchSingleFoodItemSuccess:(state,action)=>{
            state.loading=false;
            state.singleFood=action.payload
        },
        fetchSingleFoodItemFailure:(state,action)=>{
            state.loading=false;
            state.singleFood=action.payload
        },
        addToCartFoodRequest:(state)=>{
            state.loading=true;
        },
        addToCartFoodSuccess:(state,action)=>{
            state.loading=false;
            state.addCart=action.payload;
        },
        addToCartFoodFailure:(state,action)=>{
            state.loading=false;
            state.addCart=action.payload
        },
        getCartRequest:(state)=>{
            state.loading=true;
        },
        getCartSuccess:(state,action)=>{
            state.loading=false;
            state.cart=action.payload;
        },
        getCartFailure:(state,action)=>{
            state.loading=false;
            state.cart=action.payload
        },
        removeCartRequest:(state)=>{
            state.loading=true;
        },
        removeCartSuccess:(state,action)=>{
            state.loading=false;
            state.removeCart=action.payload;
        },
        removeCartFailure:(state,action)=>{
            state.loading=false;
            state.removeCart=action.payload
        },
        addAddressRequest:(state)=>{
            state.loading=true;
        },
        addAddressSuccess:(state,action)=>{
            state.loading=false;
            state.address=action.payload;
        },
        addAddressFailure:(state,action)=>{
            state.loading=false;
            state.address=action.payload
        },
        removeAddressRequest:(state)=>{
            state.loading=true;
        },
        removeAddressSuccess:(state,action)=>{
            state.loading=false;
            state.address=action.payload;
        },
        removeAddressFailure:(state,action)=>{
            state.loading=false;
            state.address=action.payload
        },

    }
})

export default userSlice