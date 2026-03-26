import React from "react";
import { Link } from "react-router-dom";

 
 const Navbar = () => {
   return (
     <div className="row">

        <div className="col-md-12">
            <nav className="navbar navbar-expand-lg bg-white shadow">
                <div className="container-fluid">
                    <Link className="navbar-brand text-warning">AJIRA GIG</Link>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarnav">
                      <span className="navbar-toggler-icon"></span>
                    </button>

                    <div className="collapse navbar-collapse" id="navbarnav">
                     <div className="navbar-nav me-auto">
                      <div className="nav-item">
                        <Link to="/Addproduct" className="nav-link">Add product</Link>
                      </div>
                      <div className="nav-item">
                        <Link to='/Getproduct' className="nav-link">Get product</Link>
                      </div>

                      
                     </div>
                     <div className="navbar-nav ms-auto">
                      <div className="nav-item">
                        <Link to="/Signin" className="nav-link">Signin</Link>
                      </div>
                      <div className="nav-item">
                        <Link to="/Signup" className="nav-link bg-success rounded-pill">Signup</Link>
                      </div>
                     </div>
                    </div>
                    
                </div>
            </nav>
        </div>
       
     </div>
   )
 }
 
 export default Navbar
 