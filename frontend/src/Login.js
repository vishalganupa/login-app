import React, { useState, useEffect } from "react";
import axios from "axios";

function Login() {

  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  useEffect(() => {
    const savedUser = localStorage.getItem("username")
    if(savedUser){
      setUsername(savedUser)
    }
  }, [])

  const handleLogin = async (e) => {

    e.preventDefault()

    try {

      const res = await axios.post(
        "https://login-app-g9an.onrender.com/login",
        {username, password}
      )

      if(res.status === 200){
        localStorage.setItem("username", username)
        window.location.href = "/welcome"
      }

    } catch(err){

      setError("Invalid username or password")

    }

  }

  return (

    <div style={{textAlign:"center", marginTop:"100px"}}>

      <h2>Login</h2>

      <form onSubmit={handleLogin}>

        <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e)=>setUsername(e.target.value)}
        />

        <br/><br/>

        <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e)=>setPassword(e.target.value)}
        />

        <br/><br/>

        <button type="submit">Login</button>

      </form>

      {error && <p style={{color:"red"}}>{error}</p>}

    </div>

  )

}

export default Login