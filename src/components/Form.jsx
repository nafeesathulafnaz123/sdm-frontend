
import React, { useEffect, useState } from 'react'
import Card from './Card'
import axios from "axios"

export default function Form() {
    const [data, setData] = useState({
        pname: '',
        pprice: 0,
        pimage: ''
    })

    const [products, setProducts] = useState([])

    const handleChange = (e) => {
        setData({ ...data, [e.target.name]: e.target.value })
    }

    const handleSubmit = async () => {
        try {
            const res = await axios.post("http://localhost:5000/api/add", data)
            console.log(res)
            alert("data added")
            fetchData()
        } catch (error) {
            console.log(error)
            alert(error)
        }
    }

    const fetchData = async () => {
        try {
            const dt = await axios.get("http://localhost:5000/api/ret")
            setProducts(dt.data.data)
            console.log(dt)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        fetchData()
    }, [])

    return (
        <div style={{
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #e0eafc, #cfdef3)',
            padding: '40px 20px',
            fontFamily: 'Arial, sans-serif'
        }}>

            <h1 style={{
                textAlign: 'center',
                color: '#1e293b',
                marginBottom: '30px',
                fontSize: '32px'
            }}>
                Product Management
            </h1>

            <div style={{
                maxWidth: '450px',
                margin: '0 auto 40px',
                backgroundColor: '#ffffff',
                padding: '30px',
                borderRadius: '15px',
                boxShadow: '0 8px 25px rgba(0,0,0,0.12)'
            }}>

                <h2 style={{
                    textAlign: 'center',
                    color: '#334155',
                    marginBottom: '25px'
                }}>
                    Add New Product
                </h2>

                <label style={labelStyle}>Product Name</label>
                <input
                    type="text"
                    placeholder="Enter product name"
                    name="pname"
                    onChange={handleChange}
                    value={data.pname}
                    style={inputStyle}
                />

                <label style={labelStyle}>Product Price</label>
                <input
                    type="number"
                    placeholder="Enter product price"
                    name="pprice"
                    onChange={handleChange}
                    value={data.pprice}
                    style={inputStyle}
                />

                <label style={labelStyle}>Product Image URL</label>
                <input
                    type="text"
                    placeholder="Enter image URL"
                    name="pimage"
                    onChange={handleChange}
                    value={data.pimage}
                    style={inputStyle}
                />

                <button
                    onClick={handleSubmit}
                    style={{
                        width: '100%',
                        padding: '13px',
                        marginTop: '15px',
                        background: 'linear-gradient(135deg, #2563eb, #4f46e5)',
                        color: 'white',
                        border: 'none',
                        borderRadius: '8px',
                        fontSize: '16px',
                        fontWeight: 'bold',
                        cursor: 'pointer',
                        boxShadow: '0 4px 10px rgba(37,99,235,0.25)'
                    }}
                >
                    + Add Product
                </button>

            </div>

            <h2 style={{
                textAlign: 'center',
                color: '#1e293b',
                marginBottom: '25px'
            }}>
                Available Products ({products.length})
            </h2>

            <div style={{
                display: 'flex',
                justifyContent: 'center',
                flexWrap: 'wrap',
                gap: '25px',
                maxWidth: '1200px',
                margin: 'auto'
            }}>
                {products.map((prod, idx) => (
                    <Card
                        key={idx}
                        image={prod.pimage}
                        name={prod.pname}
                        price={prod.pprice}
                        pid={prod._id}
                    />
                ))}
            </div>

        </div>
    )
}

const labelStyle = {
    display: 'block',
    marginBottom: '8px',
    color: '#334155',
    fontWeight: 'bold',
    fontSize: '14px'
}

const inputStyle = {
    width: '100%',
    padding: '12px',
    marginBottom: '20px',
    border: '1px solid #cbd5e1',
    borderRadius: '8px',
    fontSize: '14px',
    outline: 'none',
    boxSizing: 'border-box',
    backgroundColor: '#f8fafc'
}
