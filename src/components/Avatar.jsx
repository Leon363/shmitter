import {useDispatch, useSelector} from "react-redux";

import {setName, setAvatar} from "../configureStore/slices/userSlice.js";

const Avatar = ({size}) => {
   const {avatar, name} = useSelector(state => state.user);
    const dispatch = useDispatch();
    return (
        <img
            onClick={() => {
                const url = prompt('Enter avatar URL');
                if (url) dispatch(setAvatar(url));
            }}
            onContextMenu={e => {
                e.preventDefault();
                const nameFromPrompt  = prompt('Enter new name');
               if (nameFromPrompt ) dispatch( setName(nameFromPrompt ));
            }}
            className={`user-avatar ${size ?? ''}`}
            src={avatar}
            alt={name}
        />
    )
}

export default Avatar;