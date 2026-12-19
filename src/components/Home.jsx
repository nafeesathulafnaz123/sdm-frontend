import React from 'react'
import { useNavigate } from "react-router-dom"

export default function Home() {
  const nav = useNavigate();

  //const fnName = ()=>{
    //}
  return (
    <div>Home
      <button onClick={()=>nav("/sdm")}>About</button>
      <button onClick={()=>nav("/product")}>Products</button>    
      <button onClick={()=>nav("/State")}>State</button>  
      <button onClick={()=>nav("/Form")}>Form</button>  
    </div>
  )
}
