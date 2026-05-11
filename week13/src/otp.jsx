import {useRef,useState} from "react";
export function Otp() {
    const ref1 = useRef(null)
    const ref2 = useRef(null)
    const ref3 = useRef(null)
    const ref4 = useRef(null)
    const ref5 = useRef(null)
    const ref6 = useRef(null)
    const [disabled, setDisabled] = useState(true);
    return <>
        <div className="flex justify-center">
            <Subotp reference = {ref1} onDone = {
                ()=> {
                    ref2.current.focus()
                }} goBack={ 
                    ()=> {
                        ref1.current.focus();
                        console.log("back")
                    }
                }
            />
            <Subotp reference = {ref2} onDone = {
                ()=> {
                    ref3.current.focus()
                }} goBack={ 
                    ()=> {
                        ref1.current.focus();
                        console.log("back")
                    }
                }
            />
            <Subotp reference = {ref3} onDone = {
                ()=> {
                    ref4.current.focus()
                }} goBack={ 
                    ()=> {
                        ref2.current.focus();
                        console.log("back")
                    }
                }
            />
            <Subotp reference = {ref4} onDone = {
                ()=> {
                    ref5.current.focus()
                }} goBack={ 
                    ()=> {
                        ref3.current.focus();
                        console.log("back")
                    }
                }
            />
            <Subotp reference = {ref5} onDone = {
                ()=> {
                    ref6.current.focus()
                }} goBack={ 
                    ()=> {
                        ref4.current.focus();
                        console.log("back")
                    }
                }
            />
            <Subotp reference = {ref6} onDone = {
                ()=> {
                    ref6.current.focus()
                    setDisabled(false)
                }} goBack={ 
                    ()=> {
                        ref5.current.focus();
                        console.log("back")
                    }
                }
            />
            <button className={` ${disabled ? "bg-red-500" :"bg-green-500" }`}>
                Sign Up
            </button>
        </div>

    </>
}
function Subotp({reference, onDone, goBack}){
    return <div >
        <input className = "m-0.5 w-[40px] h-[50px] rounded-xl bg-blue-500 outline-none px-4 text-white" ref = {reference} type="text" onChange = {
            (e)=> {
                if(e.target.value.length === 1){
                    onDone()
                }
            }
        }
        onKeyDown = {
            (e)=>{
                if(e.key === "Backspace" && e.target.value === ""){
                    goBack();
                }
            }
        }
         />
    </div>
}