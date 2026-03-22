import { createSlice } from '@reduxjs/toolkit';

const userSlice = createSlice({
    name: "user",
    initialState: {name: 'Monster', avatar: 'https://gravatar.com/avatar/000?d=monsterid'},
    reducers: {
        setName: (state, action) => {state.name = action.payload}
    },
});

export const {setName, setAvatar} = userSlice.actions;
export default userSlice.reducer;