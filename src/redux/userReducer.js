import avatar from "../components/Avatar.jsx";

const initialState = {
    avatar: 'https://gravatar.com/avatar/000?d=monsterid',
    name: 'Monster'
}

export const userReducer = (state = initialState, action) => {
    switch (action.type) {
        case 'CHANGE_AVATAR':
            return {
                ...state,
                avatar: action.payload ? action.payload.avatar : state.avatar,

            }
            case 'CHANGE_NAME':
                return {
                    ...state,
                    name: action.payload
                }
                default:
                    return state;
    }

}