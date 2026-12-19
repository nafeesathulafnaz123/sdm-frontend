import React, { useEffect } from 'react'
import axios from 'axios'

export default function Card({image, name, price, pid}) {
    const stl = {
    backgroundColor:'gold',
    color: 'red',
    height:'400px',
    width:'200px',
    border:'2px solid orange'
    }
    //templaate literals ` url dynamic value pass
    const handleDelete = async(idd)=>{
      try {
        
        const del = await axios.delete(`http://localhost:5000/api/delete/${idd}`)
        console.log(del)
      } catch (error) {
        console.log(error)
      }
    }
  return (
    <div style={stl}>
        <img src={image} alt="" style={{height:"100px",width:"100px"}} />
        <h3>{name}</h3> <br />
        <h5>{price}</h5>

        <button onClick={()=>handleDelete(pid)}>detete</button>
        </div>
  )
}
