import axios from 'axios'
import React, { useState } from 'react'
import { useLocation } from 'react-router-dom'

const Mpesa = () => {
  const {product}=useLocation().state||{}
  const [message,setMessage]=useState("")
  const [error,setError]=useState("")
  const [phone,setPhone]=useState("")

  const handlesubmit=async(e)=>{
    e.preventDefault()
    setMessage("please wait as we process your request...")

    const formData=new FormData()
    formData.append("phone",phone)
    formData.append("amount",product.product_cost)


    const response=await axios.post("http://mambagicharu.alwaysdata.net/api/mpesa_payment",formData)

    setMessage(response.data.message)
  }

  const imgurl="http://mambagicharu.alwaysdata.net/static/images/"

  return (
    <div className='row justify-content-center'>
      <h2 className="text-success mt-3">Apply for the job</h2>
      <h2 className='text-success'>{message}</h2>

      <div className="col-md-6 p-3">
        <div className="card shadow p-3">
          <img src={imgurl+product.product_photo}  alt="" height="650px" /> <br />
          <h5>{product.product_name}</h5>
            
            <p className="text-muted">{product.product_description}</p>
            <b className="text-warning">{product.product_cost}</b><br />
            <form action="" onSubmit={handlesubmit}>
              <input type="email" placeholder='Enter email' className='form-control p-3' onChange={(e)=>setPhone(e.target.value)} /><br />
               <button className="btn btn-success w-100" type='submit'>Make application</button>

            </form>
           
          
        </div>
      </div>
      
    </div>
  )
}

export default Mpesa
