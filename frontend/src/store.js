import { createStore, combineReducers, applyMiddleware } from 'redux';
import { thunk } from 'redux-thunk';
import { composeWithDevTools } from '@redux-devtools/extension';
import { productsReducer, productDetailsReducer } from './reducers/productReducers';
import { authReducer, userReducer, userDetailsReducer, allUsersReducer, forgotPasswordReducer, resetPasswordReducer } from './reducers/authReducers';
import { cartReducer } from './reducers/cartReducers';
import { newOrderReducer, myOrdersReducer, orderDetailsReducer } from './reducers/orderReducers';

const reducer = combineReducers({
    products: productsReducer,
    productDetails: productDetailsReducer,
    auth: authReducer,
    user: userReducer,
    userDetails: userDetailsReducer,
    allUsers: allUsersReducer,
    forgotPassword: forgotPasswordReducer,
    resetPassword: resetPasswordReducer,
    cart: cartReducer,
    newOrder: newOrderReducer,
    myOrders: myOrdersReducer,
    orderDetails: orderDetailsReducer,
});

const getStoredCartItems = () => {
    try {
        const cartItems = localStorage.getItem('cartItems');
        return cartItems ? JSON.parse(cartItems) : [];
    } catch {
        return [];
    }
};

const getStoredShippingInfo = () => {
    try {
        const shippingInfo = localStorage.getItem('shippingInfo');
        return shippingInfo ? JSON.parse(shippingInfo) : {};
    } catch {
        return {};
    }
};

const initialState = {
    cart: {
        cartItems: getStoredCartItems(),
        shippingInfo: getStoredShippingInfo(),
    },
};

const middleware = [thunk];

const store = createStore(
    reducer,
    initialState,
    composeWithDevTools(applyMiddleware(...middleware))
);

export default store;