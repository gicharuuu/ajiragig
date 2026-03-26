import axios from 'axios'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const Signup = () => {
  // declare the 4 states to hold data
  const [Username,setUsername]=useState("")
  const [Email,setEmail]=useState("")
  const [password,setPassword]=useState("")
  const [phone,setPhone]=useState("")

  // create the  states
  const [loading,setLoading]=useState("")
  const [success,setSuccess]=useState("")
  const [error,setError]=useState("")


  // cteate the function to handle data submission

  const handlesubmit=async(e)=>{
    e.preventDefault()
    // set the loading
    setLoading("Please wait...")

    // create a form data
    const formData=new FormData()
    formData.append("username",Username)
    formData.append("email",Email)
    formData.append("password",password)
    formData.append("phone",phone)

    // submit the details
    try {
    const response=await axios.post("http://mambagicharu.alwaysdata.net/api/signup",formData)
    setSuccess(response.data.message)
    setLoading("")

   

    } catch (error) {
      setError(error.message)
     
      
    }
  }


  return (
    <div className='row mt-4 justify-content-center'>
      
      <div className="col-md-6 card shadow p-4">
        <h1>Signup</h1>
        <h2 className='text-primary'>{loading}</h2>
        <h2 className='text-success'>{success}</h2>
        <h2 className='text-danger'>{error}</h2>
        {/* Create a form */}
        <form action="" onSubmit={handlesubmit}>
          <input type="text" placeholder='Enter Username' className='form-control' onChange={(e)=>setUsername(e.target.value)} required/><br />
          {/* input for email */}
          <input type="Email" placeholder='Enter Email' className='form-control' onChange={(e)=>setEmail(e.target.value)} required/><br />
          <input type="password" placeholder='Enter password' className='form-control' onChange={(e)=>setPassword(e.target.value)} required/><br />
          <input type="tell" placeholder='Enter phone' className='form-control' onChange={(e)=>setPhone(e.target.value)} required/><br />
          <input type="submit"  value="signup" className='btn btn-outline-dark w-100' />
      
        </form>
        Already have an account? <Link to="/signin">Signin</Link>

      </div>

    </div>
  )
}

export default Signup
