import React,{createContext, useContext,useState} from 'react'
import  Home  from './pages/Home/home'
import Login from './pages/Login/Login'
import { Routes, Route } from "react-router-dom";

export const context=createContext(null)

const App = () => {
  const [name, setName] = useState("");
  const [auth,setAuth] = useState(false)
  return (
    <div>
      <context.Provider  value={{auth,setAuth,name,setName}}>
      <Routes>
      <Route path='/' element={<Home/>} />  
      <Route path='/login' element={<Login/>}/>
      </Routes>
      </context.Provider>
    </div>
  )
}

export default App