import axios from 'axios'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Signin = () => {

  const navigate=useNavigate()
  // declare 2 states
  const [email,setEmail]=useState("")
  const [password,setPassword]=useState("")

  
  //3 state process
    const[loading,setLoading]=useState("")
    const[success,SetSuccess]=useState("")
    const[error,setError]=useState("")

    // function
    const handlesubmit=async(e)=>{
    e.preventDefault()  

    // set loading
    setLoading("please wait...")

    // prepare your data
    const formData=new FormData()
    formData.append("email",email)
    formData.append("password",password)

    try {
      const response=await axios.post("https://lewie.alwaysdata.net//api/signin",formData)
      setLoading("")
      setError("")
      if(response.data.user){
        SetSuccess(response.data.Message)
        navigate("/getproduct")
      }
      else{
        setError(response.data.Message)
      }

    
    } catch (error) {
      setLoading("")
      setError("")



      // clear data/empty
      setEmail("")
      setPassword("")
      setLoading("")

    }
    }
    
    
  return (
    <div className='row justify-content-center mt-4'>
      <div className='col-md-6 card shadow p-4'>
        <h1>Sign In</h1>
        {/*binding the 3 state */} 
        <h2 className='text-primary'>{loading}</h2>
        <h2 className='text-success'>{success}</h2>
        <h2 className='text-danger'>{error}</h2>

        <form onSubmit={handlesubmit}>
          <input type="email" placeholder='Email'className='form-control'onChange={(e)=>setEmail(e.target.value)} required /><br />
          <input type="password" placeholder='Password'className='form-control'onChange={(e)=>setPassword(e.target.value)} required /><br />
          <input type="submit"value="Sign In" className='btn btn-outline-primary w-100' /><br /><br />
          <p>Already have an account? <Link to="/signup">Sign Up</Link></p>
        </form>


      </div>
    </div>
  )
}

export default Signin