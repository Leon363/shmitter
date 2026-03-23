import {CHANGE_STATS} from "../actions/statsActions.js";


const initialState = {
    followers: 0,
    following: 0
}

export const statsReducer = (state = initialState, action) => {
    switch (action.type) {
        case CHANGE_STATS:
            const {statsType, sum} = action.payload;
        if(statsType === 'CHANGE_FOLLOWERS') {
            const result = state.followers + sum;
            return {...state, followers: result  < 0 ? 0 : result };
        }
        if(statsType === 'CHANGE_FOLLOWING') {
            const result = state.following + sum;
            return {...state, following: result  < 0 ? 0 : result};
        }
        return state;
        default:
            return state;
    }
}