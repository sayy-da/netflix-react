import React, { useContext, useEffect, useState } from "react";
import logo from "../../assets/logo.png";
import "./Login.css";
import { context } from "../../App";
import { useNavigate } from "react-router-dom";



function Login() {
   const [signState, setSignState] = useState("Sign In");
   const [email, setEmail] = useState("");
   const [password, setPassword] = useState("");
   const {name,setName,auth,setAuth} = useContext(context)
   const navigate = useNavigate()
 
   useEffect(()=>{
     if(auth==true){
      navigate("/"); 
     }
   },[])

   const signUp = (e) => {
    e.preventDefault(); 

    if (signState === "Sign Up") {
      if (!name || !email || !password) {
        alert("All fields are required for signup!");
        return;
      }
      localStorage.setItem("user", JSON.stringify({ name, email, password }));
      alert("Signup successful! You can now sign in.");
      setSignState("Sign In");
    } else {
   
      const storedUser = JSON.parse(localStorage.getItem("user"));

      if (storedUser && storedUser.email === email && storedUser.password === password) {
        setAuth(true);
        navigate("/"); 
      } else {
        alert("Invalid credentials! Please try again.");
      }
    }
  };


  return (
  
    <div className="login">
      <img className="logoimage" src={logo} alt="Logo" />
      <div className="login-form">
        <h1>{signState}</h1>
        <form>
          {signState === "Sign Up" && (
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              type="text"
              placeholder="Your name"
            />
          )}
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            placeholder="Email"
            required
          />
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            placeholder="Password"
            required
          />
          <button type="submit" onClick={signUp}>{signState}</button>
        </form>
        <div className="form-switch">
          {signState === "Sign In" ? (
            <p>
              New to Netflix?{" "}
              <span onClick={() => setSignState("Sign Up")}>
                Sign Up Now
              </span>
            </p>
          ) : (
            <p>
              Already have an account?{" "}
              <span onClick={() => setSignState("Sign In")}>
                Sign In Now
              </span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Login;