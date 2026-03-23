import {combineReducers} from 'redux'
import {statsReducer} from "../redux/statsReducer.js";
import {userReducer} from "../redux/userReducer.js";
// import {userReducer} from '../redux/userReducer.js';
// import {statsReduser} from '../redux/statsReduser.js';




export const rootReducer = combineReducers({
    stats:  statsReducer,
    user: userReducer

})