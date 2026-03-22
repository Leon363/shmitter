import userReducer from './slices/userSlice.js';
import statsReducer from './slices/statsSlice.js';
import {configureStore} from "@reduxjs/toolkit";



export const store = configureStore({
    reducer:{
        user: userReducer,
        stats: statsReducer,
    }
})