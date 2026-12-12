
import { useState } from 'react'
import './App.css'

function App() {
  const[username, setUsername]= useState("");
  const[password, setPassword]= useState("");
  const[message, setMessage]=useState("");
  const[isSuccess, setIsSuccess] =useState(false);
  const handleLogin=(e)=>{
    e.preventDefault();
      if(!username || !password) return;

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
        <div className='form-group'>
          <label htmlFor='username'>Username</label>
           <input
            id="username" 
            type='text'
            value={username}
            placeholder='Enter username'
            onChange={(e)=>{
              setUsername(e.target.value); 
              setMessage("");
              }}
              required 
            />
        </div>
        <div className='form-group'>
          <label htmlFor='password'>Password</label>
          <input
            id="password"
            type='password'
            value={password}
            placeholder='Enter password'
            onChange={(e)=>{
              setPassword(e.target.value);
              setMessage("");
            }}
            required
          />
        </div>
        <button type='submit'>Login</button>
        {message && (
          <p  className={isSuccess ? 'success' : 'error'}>{message}</p>
        )}
      </form>
    </div>
  )
}

export default App
