import axios from 'axios'
import React, { useState } from 'react'

const Addproduct = () => {
  const [productname,setProductname]=useState("")
  const [productdescription,setProductdecription]=useState("")
  const [productcost,setProductcost]=useState('')
  const [productphoto,setProductphoto]=useState("")

  // state 3 process
  const [loading,setLoading]=useState("")
  const [success,SetSuccess]=useState("")
  const [error,setError]=useState("")

  // creating function 
  const handleSubmit=async(e)=>{
    e.preventDefault()
    setLoading("please wait...")


    // create formdata
    const formData=new FormData()

    formData.append("product_name",productname)
    formData.append("product_description",productdescription)
    formData.append("product_cost",productcost)
    formData.append("product_photo",productphoto)

    try {
      const response=await axios.post("https://lewie.alwaysdata.net/api/add_product",formData)
      setLoading("")
      setError("")
      SetSuccess(response.data.Message)
    } catch (error) {
      setLoading("")
      setError('')
      SetSuccess(error.message)
      
    }
  }
    
                                                                                       


  return (
    <div className='row justify-content-center mt-4'>
      <div className='col-md-6 card shadow p-4'>
        <h2>Upload Product</h2>

        {/* binding */}
        <h2 className='text-primary'>{loading}</h2>
        <h2 className='text-success'>{success}</h2>
        <h2 className='text-danger'>{error}</h2>

        <form onSubmit={handleSubmit}>
        <input type="text" placeholder='Enter product name' className='form-control' onChange={(e)=>setProductname(e.target.value)} required/><br />
        <textarea type="text"placeholder='Describe your product'className="form-control"onChange={(e)=>setProductdecription(e.target.value)} required></textarea><br />
        <input type="number" placeholder='Enter product cost' className='form-control' onChange={(e)=>setProductcost(e.target.value)} required/><br />
        <input type="file" className='form-control' onChange={(e)=>setProductphoto(e.target.files[0])} required accept='image/*'/><br />
        <input type="submit" value="Upload Product" className='btn btn-outline-primary w-100' />
        </form>
      </div>
      
    </div>
  )
}

export default Addproduct