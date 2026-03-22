import {createSlice} from '@reduxjs/toolkit';

const statsSlice = createSlice({
    name: 'stats',
    initialState: {
            followers: 0,
            following: 0
    },
    reducers: {
        updateFollowers: (state, action) => {
            state.followers += action.payload;
            if (state.followers < 0) state.followers = 0;
        },
        updateFollowing: (state, action) => {
            state.following += action.payload;
            if (state.following < 0) state.following = 0;
        }

    }
})

export const {updateFollowers, updateFollowing} = statsSlice.actions;
export default statsSlice.reducer;