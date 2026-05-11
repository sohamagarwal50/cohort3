import { useEffect, useState,useRef } from 'react'
import './App.css'
import { WebSocket} from 'ws';
function App() {
  const [socket, setSocket] = useState();
  const inputRef = useRef(null);
  function sendMessage() {
    if(!socket) return;
    const message = inputRef.current.value;
    //@ts-ignore
    socket.send(message);
  }
  useEffect(() => {
    const ws = new WebSocket('ws://localhost:8080');
    setSocket(ws);
    ws.onmessage = (e) => {
      alert(`Message from server: ${e.data}`);
    }
  },[]);

  return (
    <div>
      <input ref={inputRef} type="text" placeholder="Message..." />
      <button onClick={sendMessage}>Send</button>
    </div>
  )
}

export default App
