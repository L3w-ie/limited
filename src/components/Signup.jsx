import axios from 'axios'
import React, { useState } from 'react'
import { Await, Link } from 'react-router-dom'

const Signup = () => {
  const[Username,setUsername]=useState("")
  const[email,setemail]=useState("")
  const[password,setPassword]=useState("")
  const[phone,setphone]=useState("")


  // 3 state
  const[loading,setLoading]=useState("")
  const[success,SetSuccess]=useState("")
  const[error,setError]=useState("")

  // create a function to handle submit
  const handlesubmit=async(e)=>{
    e.preventDefault()

    // set loading
    setLoading("please wait....")

    // prepare your data
    const formData=new FormData()
    formData.append("username",Username)
    formData.append("email",email)
    formData.append("password",password)
    formData.append("phone",phone)


    try {
      const response=await axios.post("https://lewie.alwaysdata.net/signup",formData)
      SetSuccess(response.data.Message)
      setLoading("")

      // set fields to empty
      setUsername("")
      setemail("")
      setPassword("")
      setphone("")
      setLoading("")

    



    } catch (error) {
      setError(error.message)
      setLoading("")
      
    }
    
  }
  
  return (
    <div className="row justify-content-center mt-4">
      <div className="col-md-6 card shadow p-4">
      <h1>Sign Up</h1>

      {/* binding */}
      <h2 className='text-primary'>{loading}</h2>
      <h2 className='text-success'>{success}</h2>
      <h2 className='text-danger'>{error}</h2>


     <form onSubmit={handlesubmit}>
      <input type="text" placeholder='Enter Username'className='form-control' onChange={(e)=>setUsername(e.target.value)} required/><br />
      <input type="email" placeholder='Enter Email' className='form-control' onChange={(e)=>setemail(e.target.value)} required/><br />
      <input type="password" placeholder='Enter Password'className='form-control' onChange={(e)=>setPassword(e.target.value)} required/><br />
       <input type="tel" placeholder='Enter Phone'className='form-control' onChange={(e)=>setphone(e.target.value)}required/><br />
      <input type="submit" value="Signup" className='btn btn-outline-primary  w-100'/><br />
      <p>Already have an account? <Link to="/signin">Sign In</Link></p>

      </form>
    </div>
    </div>
  )
}

export default Signup
