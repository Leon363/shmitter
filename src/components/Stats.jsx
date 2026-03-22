import Avatar from "./Avatar.jsx";
import {useDispatch, useSelector} from "react-redux";
import { updateFollowers, updateFollowing } from "../configureStore/slices/statsSlice.js";

const Stats = () => {
    const {name} = useSelector(state => state.user);
    const {followers, following} = useSelector(state => state.stats);
    const dispatch = useDispatch();

    return (
        <div className={'user-stats'}>
            <div>
                <Avatar/>
                {name}
            </div>
            <div className={'stats'}>
                <div
                    onClick={() => dispatch(updateFollowers(1))}
                    onContextMenu={(e) => {
                        e.preventDefault();
                        dispatch(updateFollowers(-1));
                    }}
                >Followers: {followers}</div>
                <div
                    onClick={() => dispatch(updateFollowing(1))}
                    onContextMenu={(e) => {
                        e.preventDefault();
                         dispatch(updateFollowing(-1));
                    }}
                >Following: {following}</div>
            </div>
        </div>
    )
}

export default Stats;