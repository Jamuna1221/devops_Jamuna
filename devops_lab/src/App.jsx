import { useState,useEffect } from 'react'

import './App.css'

function App() {
  const [post,setpost] = useState("");

  const findpost=()=>{
    useEffect(
      fetch("https://jsonplaceholder.typicode.com/posts/1").then(res=>res.json()).then(value=>setpost(value)),[]);
      setpost(res);
  }
  
  
  return (
    <><h2>welcome to Weather app</h2>
      <div>
        <input type='text'
        placeholder='type location '
        
        value={post}
        onChange={(e)=>{e.target.value}}></input>
        <br></br>
        <button onClick={findpost}>get weather</button>
      </div>
      <p >
        <h2>posts</h2>
        <li>post.map()</li>
      </p>
    </>
  )
}

export default App;
