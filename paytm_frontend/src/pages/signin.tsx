import { useRef } from "react";
import { Button } from "../ui/Button";
import { Input } from "../ui/input";
import axios from "axios";
import { useNavigate } from "react-router-dom";
export function Signin() {
    const usernameRef = useRef<HTMLInputElement>(null);
    const passwordRef = useRef<HTMLInputElement>(null);
    const navigate = useNavigate();

    async function signin() {
        const username = usernameRef.current?.value;
        console.log(usernameRef.current?.value)
        const password = passwordRef.current?.value;
        const response = await axios.post("http://localhost:3000/api/v1/signin", {
            username,
            password
        })
        const jwt = response.data.token;
        console.log(jwt);
        localStorage.setItem("token", jwt);
        navigate("/dashboard")
    }
    return <div className="h-screen w-screen bg-gray-200 flex justify-center items-center">
        <div className="bg-white rounded-xl border min-w-48 p-8">
            <Input reference={usernameRef} placeholder="Username" />
            <Input reference={passwordRef} placeholder="Password" />
            <div className="flex justify-center pt-4">
                <Button onClick={signin} variant="primary" text="Signin"/>
            </div>
        </div>
    </div>
}