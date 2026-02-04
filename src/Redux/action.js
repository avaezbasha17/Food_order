import axios from 'axios';
import userSlice from './userSlice';

export const USER_LOCALHOST = `http://localhost:4000`

const action = userSlice.actions;

export const fetchUserEmailorPhone = (data, type) => {
    return (dispatch) => {
        dispatch(action.fetchUserEmailOrPhoneRequest())
        return axios.post(`${USER_LOCALHOST}/getUserEmailorPhone`, { data, type })
            .then(res => dispatch(action.fetchUserEmailOrPhoneSuccess(res.data)))
            .catch(err => dispatch(action.fetchUserEmailOrPhoneFailure(err.message)))
    }
}

export const fetchUserEmailAndPhone = ({ email, phone }) => {
    return (dispatch) => {
        dispatch(action.fetchUserEmailAndPhoneRequest())
        return axios.post(`${USER_LOCALHOST}/getUserEmailandPhone`, { email, phone })
            .then(res => dispatch(action.fetchUserEmailAndPhoneSuccess(res.data)))
            .catch(err => dispatch(action.fetchUserEmailAndPhoneFailure(err.message)))
    }
}

export const addUsers = (payload) => {
    return (dispatch) => {
        dispatch(action.addUsersRequest())
        return axios.post(`${USER_LOCALHOST}/addUser`, payload)
            .then(res => dispatch(action.addUsersSuccess(res.data)))
            .catch(err => dispatch(action.addUsersFailure(err.message)))
    }
}

export const fetchFood = () => {
    return (dispatch) => {
        dispatch(action.fetchFoodRequest())
        return axios.post(`${USER_LOCALHOST}/getFoods`)
            .then(res => dispatch(action.fetchFoodSuccess(res.data)))
            .catch(err => dispatch(action.fetchFoodFailure(err.message)))
    }
}

export const fetchFoodItem = (ItemName) => {
    return (dispatch) => {
        dispatch(action.fetchFoodItemRequest())
        return axios.post(`${USER_LOCALHOST}/getFoodItem`, { ItemName })
            .then(res => action.fetchFoodItemSuccess(res.data))
            .catch(err => action.fetchFoodItemFailure(err.message))
    }
}

export const fetchSingleFoodItem = (id) => {
    return (dispatch) => {
        dispatch(action.fetchSingleFoodItemRequest())
        return axios.post(`${USER_LOCALHOST}/getSingleFoodItem`, { id })
            .then(res => action.fetchSingleFoodItemSuccess(res.data))
            .catch(err => action.fetchSingleFoodItemFailure(err.message))
    }
}

export const addToCartFood = (payload) => {
    return (dispatch) => {
        dispatch(action.addToCartFoodRequest())
        return axios.post(`${USER_LOCALHOST}/addToCart`, { payload })
            .then(res => action.addToCartFoodSuccess(res.data))
            .catch(err => action.addToCartFoodFailure(err.message))
    }
}

export const getCart = (cart) => {
    return (dispatch) => {
        dispatch(action.getCartRequest())
        return axios.post(`${USER_LOCALHOST}/getCart`, { cart })
            .then(res => action.getCartSuccess(res.data))
            .catch(err => action.getCartFailure(err.message))
    }
}

export const removeCart = ({ id, userId }) => {
    return (dispatch) => {
        dispatch(action.removeCartRequest())
        return axios.post(`${USER_LOCALHOST}/removeCart`, { id, userId })
            .then(res => action.removeCartSuccess(res.data))
            .catch(err => action.removeCartFailure(err.message))
    }
}

export const addAddress = ({ userId, house, street, area, district, state, pinCode }) => {
    return (dispatch) => {
        dispatch(action.addAddressRequest())
        return axios.post(`${USER_LOCALHOST}/addAddress`, { userId, house, street, area, district, state, pinCode })
            .then(res=>dispatch(action.addAddressSuccess(res.data)))
            .catch(err=>dispatch(action.addAddressFailure(err.message)))
    }
}

export const removeAddress = ({id,userId}) =>{
    return (dispatch) => {
        dispatch(action.removeAddressRequest())
        return axios.post(`${USER_LOCALHOST}/removeAddress`,{id,userId})
        .then(res=>dispatch(action.removeAddressSuccess(res.data)))
        .catch(err=>dispatch(action.removeAddressFailure(err.message)))
    }
}