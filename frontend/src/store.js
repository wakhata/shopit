import { createStore, combineReducers, applyMiddleware } from 'redux';
import { thunk } from 'redux-thunk';
import { composeWithDevTools } from '@redux-devtools/extension';
import { productsReducer, productDetailsReducer } from './reducers/productReducers';
import {
    authReducer,
    userReducer,
    userDetailsReducer,
    allUsersReducer,
    forgotPasswordReducer,
    resetPasswordReducer
} from './reducers/authReducers';

const reducer = combineReducers({
    products: productsReducer,
    productDetails: productDetailsReducer,
    auth: authReducer,
    user: userReducer,
    userDetails: userDetailsReducer,
    allUsers: allUsersReducer,
    forgotPassword: forgotPasswordReducer,
    resetPassword: resetPasswordReducer,
});

const initialState = {};

const middleware = [thunk];

const store = createStore(
    reducer,
    initialState,
    composeWithDevTools(applyMiddleware(...middleware))
);

export default store;