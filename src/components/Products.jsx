import React from 'react'
import Card from './Card'
import ScreenImg from '../assets/vite.svg'
import { useNavigate } from "react-router-dom"

export default function Products() {
  const nav = useNavigate();

  return (
    <div style={{display:"flex",gap: "10px"}}Products>

        <Card image={ScreenImg} name={"vite"} price={"1000"}/> 
        <Card image={ScreenImg} name={"vite"} price={"1000"}/>
        <Card image={ScreenImg} name={"vite"} price={"1000"}/>
        <Card image={ScreenImg} name={"vite"} price={"1000"}/>
        <button onClick={()=>nav("/sdm")}>About</button>
      <button onClick={()=>nav("/")}>Home</button>
    </div>
    
  )
}
