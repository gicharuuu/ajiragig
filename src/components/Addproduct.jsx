import axios from 'axios'
import React, { useState } from 'react'

const Addproduct = () => {
  const [productname,setProductname]=useState("")
  const [productdesription,setProductdescription]=useState("")
  const [productcost,setProductcost]=useState("")
  const [productphoto,setProductphoto]=useState("")

  const [loading,setLoading]=useState("")
  const [success,setSuccess]=useState("")
  const [error,setError]=useState("")
  

  const handlesubmit=async(e)=>{
    e.preventDefault()
    // set laoding
    setLoading("Please wait...")

    // form data
    const formData=new FormData()
    formData.append("product_name",productname)
    formData.append("product_description",productdesription)
    formData.append("product_cost",productcost)
    formData.append("product_photo",productphoto)

    // try and catch method
    try {
      const response=await axios.post("http://mambagicharu.alwaysdata.net/api/add_product",formData)
      setSuccess(response.data.message)
      
       // Reset form
      setProductname("")
      setProductdescription("")
      setProductcost("")
      setProductphoto("")

      
    } catch (error) {
      setLoading("")      
      setSuccess("")
      setError(error.message)
    }
  }

  

  return (
    <div className='row mt-4 justify-content-center'>
      <div className="col-md-6 card shadow p-4">
        <h1  className='text-center'>Upload Jobs</h1>
        <h2 className="text-warning">{loading}</h2>
        <h2 className="text-success">{success}</h2>
        <h2 className="text-danger">{error}</h2>
        <form action="" onSubmit={handlesubmit}>
          <input type="text" className='form-control' placeholder='Enter job name' onChange={(e)=>setProductname(e.target.value)} required/><br />
          <textarea name="" id=""  rows="3" placeholder='Describe your job' className='form-control' onChange={(e)=>setProductdescription(e.target.value)} required></textarea><br />
          <input type="text" className="form-control" placeholder='Enter applicatin cost' onChange={(e)=>setProductcost(e.target.value)} required/><br />
          <input type="file" className="form-control" onChange={(e)=>setProductphoto(e.target.files[0])} required accept='image/*'/><br />
          <input type="submit" value="Upload Product" className='btn btn-outline-dark w-100 text-primary' />
        </form>
      </div>
    </div>
  )
}

export default Addproduct
