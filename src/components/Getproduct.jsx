import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Getproduct = () => {
  const navigate=useNavigate()

  const [Products,setProducts]=useState([])
  const [loading,setLoading]=useState("")
  const [error,setError]=useState("")

  // functions to handle get product process

  const getProduct=async()=>{
    setLoading("please wait we are retreiving products...")

    try {
      const response=await axios.get("http://mambagicharu.alwaysdata.net/api/get_product")
      setLoading("")   
      setProducts(response.data)
      setError("")
    } catch (error) {
      setLoading("")
      setError(error.message)
    }
  }

  useEffect(()=>{
    getProduct()
  },[])

  const imgurl="http://mambagicharu.alwaysdata.net/static/images/"



  return (
  
    <div className='row'>
      <h2 className='p-2 text-center'>Available jobs</h2>
      <h2 className="text-warning">{loading}</h2>
      <h2 className="text-danger">{error}</h2>

      <section className='row'>
        <div className='col-md-12'>
          <div className="carousel slide" data-bs-ride="carousel" id='mycarousel'>
            <div className="carousel-inner">
              <div className="carousel-item active">
                <img src="/images/image1.jpeg" alt="image1" height="300px" width="100%"/>
              </div>
              <div className="carousel-item">
                <img src="/images/image2.jpeg" alt="image2" height="300px" width="100%" />
              </div>
              <div className="carousel-item">
                <img src="/images/image3.jpeg" alt="image3" height="300px" width="100%"/>
              </div>
              <div className="carousel-item">
                <img src="/images/image4.jpeg" alt="image4" height="300px" width="100%"/>
              </div>
            </div>
            <a href="#mycarousel" class="carousel-control-prev" data-bs-slide="prev">
              <span class="carousel-control-prev-icon bg-danger"></span>
             </a>
            <a href="#mycarousel" class="carousel-control-next" data-bs-slide="next">
              <span className='carousel-control-prev-icon bg-danger'></span>
            </a>
          </div>
        </div>
      </section>
      

      
      {Products.map((product)=>(
        

      <div className="col-md-4 justify-content-center">
        <div className="card shadow m-3 ">
          <img src={imgurl+product.product_photo} alt="" height="340px" width="372px"/>

          <div className="card-body">
            <h5>{product.product_name}</h5>
            
            <p className="text-muted">{product.product_description}</p>
            <b className="text-warning">{product.product_cost}</b><br />
            <button className='btn btn-primary w-100' onClick={()=>navigate("/Mpesa",{state:{product}})}>Apply Now </button>
          </div>
        </div>
        </div>  
      ))}
      <section className='row bg-warning text-light p-4'>
      <div className="col-md-4">
          <h4>About us</h4>
              <p class="text-center">We are located at kimathi road for more enquries</p>
              <b class="text-dark">+254796791093</b>
              <br />
              <b class="text-dark">gicharumercy078@gmail.com</b>

            

        </div>

        <div className="col-md-4">
          <h4>Contact us</h4>
          <form action="">
            <input type="email" placeholder='enter email' className='form-control' /><br />
            <input type="textarea" placeholder='leave a comment' className='form-control' /><br />
            <button className='btn btn-danger'>send</button><br />
          </form>
        </div>

        <div className="col-md-4">
           <h4 class="text-center">Stay connected</h4>
           <img src="/images/fb.png" alt="fb" />
           <img src="/images/in.png" alt="in" />
           <img src="/images/x.png" alt="x" />
           <p class="text-dark">For complains or compliments please reach us through the social medias above and for more information regarding our shop contact us through the number given.</p>

        </div>
      </section>
    </div>
  )
}

export default Getproduct