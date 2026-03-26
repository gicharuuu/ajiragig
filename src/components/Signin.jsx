import axios from 'axios'
import React from 'react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Signin = () => {

  const navigate=useNavigate()

  const [Email,setEmail]=useState("")
  const [password,setPassword]=useState("")


  //  2 states to show what is happening
  const [loading,setLoading]=useState("")
  const [success,setSuccess]=useState("")
  const [error,setError]=useState("")

  // create the function handle submit

  const handlesubmit=async(e)=> {
    e.preventDefault()
    // update loading state

    setLoading("")
    const formData=new FormData()
    formData.append("email",Email)
    formData.append("password",password)

    try {
      const response=await axios.post("http://mambagicharu.alwaysdata.net/api/signin",formData)
      if(response.data.user){
        setLoading("")
        setSuccess(response.data.message)
        navigate("/getproduct")
      
      }
      else{
        setLoading("")
        setSuccess("")
        setError(response.data.message)

      }
      }
      
     catch (error) {
      setLoading("")
      setSuccess("")
      setError(error.message)
    }
  }



  return(
    <div className="row mt-4 justify-content-center">
      <div className='col-md-6 card shadow p-4'>
      <h1>Sign In</h1>
      {/* bind the startes */}

      <h2 className="text-warning">{loading}</h2>
      <h2 className="text-success">{success}</h2>
      <h2 className="text-danger">{error}</h2>





      <form action="" onSubmit={handlesubmit}>
        <input type="email"  placeholder='Email' className='form-control' onChange={(e)=>setEmail(e.target.value)} required/><br />
        <input type="password" placeholder='Password' className='form-control' onChange={(e)=>setPassword(e.target.value)} required/><br />
        <input type="submit" value="sign in"  className='btn btn-primary w-100' />

        Don't have an account? <Link to="/signup">Sign up</Link>
      </form>
    </div>
    </div>
    
  )
}

export default Signin
                                                                                  