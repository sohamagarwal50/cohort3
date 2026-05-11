"use client"
import axios from "axios"
export default function(){
    return <div>
        <div>Sign Up Page</div>
        <input id="username" type="text" placeholder="Username"/>
        <input id="password" type="password" placeholder="Password"/>
        <button onClick={async () => {
            const usernameElement = document.getElementById("username") as HTMLInputElement;
            const username = usernameElement?.value;
            const passwordElement = document.getElementById("password") as HTMLInputElement;
            const password = passwordElement?.value;
            const res = await axios.post("http://localhost:3000/api/signin",{username:username, password: password});
            console.log(res.data);
            localStorage.setItem("token", res.data.token);
        }}>Sign Up</button>
    </div>
}