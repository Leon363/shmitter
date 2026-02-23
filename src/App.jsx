import './App.css'
import Navigation from "./components/Navigation.jsx";
import Body from "./components/Body.jsx";
import React from "react";

function App() {

    const [user, setUser] = React.useState({
        avatar: 'https://gravatar.com/avatar/000?d=initials',
        name: 'User Name',
    });

    const [stats, setStats] = React.useState({
        followers: 10,
        following: 100,
    });


  return (
    <div className={'app'}>
        <Navigation user={user}/>
        <Body user={user} stats={stats}/>
    </div>
  )
}

export default App
