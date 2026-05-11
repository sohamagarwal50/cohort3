import {BrowserRouter, Routes, Route, Link, useNavigate} from "react-router-dom";
function App() {
//we can use link intead of <a> inside the browser router
// we can use usenavigate as custom hook
  return (
    <div>
      <a href = "/">Allen</a>
      |
      <a href="/class11">Class 11</a>
      |
      <a href = "/class12">Class 12</a>
      <BrowserRouter>
        <Routes>
          <Route path = "/class11" element = {<Class11/>}/>
          <Route path = "/class12" element = {<Class12 />}/>
          <Route path = "/" element = {<Landing />}/>
        </Routes>
      </BrowserRouter>
    </div>
  )
}
function Landing(){
  return <div>
    hello there
  </div>
}
function Class11(){
  return <div>
    class 11 sucks
  </div>
}
function Class12(){
  return <div>
    class 12 sucks more
  </div>
}

export default App
