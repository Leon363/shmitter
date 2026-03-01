import './App.css'
import Navigation from "./components/Navigation.jsx";
import Body from "./components/Body.jsx";
import React from "react";
import {ShmitterContext} from "./utils/context.jsx";

function App() {

    const [user, setUser] = React.useState({
        avatar: 'https://gravatar.com/avatar/000?d=initials',
        name: 'User Name',
    });


    const [stats, setStats] = React.useState({
        followers: 10,
        following: 100,
    });

    const changeAvatar = url => setUser({ ...user, avatar: url || user.avatar });
    const changeName = (name) => setUser({ ...user, name: name });
    const changeStats = (field, delta) => {
        setStats(prev => {
            const nextVal = prev[field] + delta;

            return {
                ...prev,
                [field]: nextVal < 0 ? 0 : nextVal
            }
        })
    }

  return (
    <div className={'app'}>
        <ShmitterContext value={{
            user, stats, changeAvatar,changeName, changeStats
        }}>
            <Navigation />
            <Body />
        </ShmitterContext>
    </div>
  )
}

export default App
