"use client"
import { useEffect,useState } from "react";
import axios from "axios";
export default function ProfilePage(){
    const [pic,setPic] = useState("");
    useEffect( () => {
        const fetchProf = async () => {const res = await axios.get("http://localhost:3000/api/profile",{headers: {Authorization:localStorage.getItem("token")}});
        console.log(res.data);
        setPic(res.data.picture);
    }
        fetchProf();
    },[]);
    return <div>
        {pic}
    </div>
        
}