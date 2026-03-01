import {useContext, useState} from "react";
import {ShmitterContext} from "../utils/context.jsx";

const Avatar = ({size}) => {
    const {user, changeAvatar, changeName} = useContext(ShmitterContext)
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newName, setNewName] = useState(user.name);


    return (
        <>
            <img
                onClick={() => {
                    const url = prompt('enter avatar');
                    changeAvatar(url);
                }}
                className={`user-avatar ${size ?? ''}`} src={user.avatar} alt={user.name}
                onContextMenu={(e) => {
                    e.preventDefault();
                    setIsModalOpen(true)
                }}
            />


            {isModalOpen && (
                <div className="modal">
                    <input value={newName} onChange={
                        (e) =>
                            setNewName(e.target.value)
                    }
                    />

                    <button onClick={() => {
                        changeName(newName);
                        setIsModalOpen(false);
                    }}
                    >
                        Save
                    </button>

                    <button onClick={() => setIsModalOpen(false)}>
                        Cancel
                    </button>
                </div>
            )}
        </>)
}

export default Avatar;