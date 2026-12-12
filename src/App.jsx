
import { useState } from 'react'
import './App.css'

function App() {
  const[username, setUsername]= useState("");
  const[password, setPassword]= useState("");
  const[message, setMessage]=useState("");
  const[isSuccess, setIsSuccess] =useState(false);
  const handleLogin=(e)=>{
    e.preventDefault();
      if(username === "user" && password==="password"){
        setMessage("Welcome, user");
        setIsSuccess(true);
      }else{
        setMessage("Invalid username or password");
        setIsSuccess(false);
      }
  };
  return (
    <div className="container">
      <form className='login-form' onSubmit={handleLogin}>
        <h1>XLogin</h1>
        <input
          type={"text"}
          placeholder={"Username"}
          value={username}
          onChange={(e)=> setUsername(e.target.value)}
          required
         />
         <input
          type={"password"}
          placeholder={"Password"}
          value={password}
          onChange={(e)=> setPassword(e.target.value)}
          required
          />
          <button type={"submit"}>Login</button>
          {message &&(
            <p className={isSuccess ? "success" : "error"}>{message}</p>
          )}
      </form>
    </div>
  )
}

export default App
