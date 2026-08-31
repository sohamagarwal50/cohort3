import { useEffect,useState } from "react"
import { Appbar } from "../ui/appbar"
import { Balance } from "../ui/balance"
import { Users } from "../ui/user"
import axios from "axios"

export const Dashboard = () => {
  const [val,setVal] = useState(0);
    useEffect(() => {
      axios.get("http://localhost:3000/api/v1/balance",{
        headers : {
          "Authorization" : localStorage.getItem("token")
        }
      }).then(response => setVal(response.data.balance))
    },[]);
    return <div>
        <Appbar />
        <div className="m-8">
            <Balance value={val.toFixed(2)} />
            <Users />
        </div>
    </div>
}