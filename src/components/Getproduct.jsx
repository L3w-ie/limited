import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Getproduct = () => {
  const navigate=useNavigate()

  const [products,setProducts]=useState([])
  const [loading,setLoading]=useState("")
  const [error,setError]=useState("")

  const getProduct=async()=>{
    setLoading("Please wait we are retreiving the products....")
    try {
      const response=await axios.get("https://lewie.alwaysdata.net/api/get_product")
      setLoading("")
      setError("")
      setProducts(response.data)

    } catch (error) {
      setLoading("")
      setError(error.Message)
      
    }
  }

  useEffect(()=>{
    getProduct()
  },[])

  const imgurl="https://lewie.alwaysdata.net/static/images/"
  return (
    <div className='row'>
      <h2 className='mt-3 text-muted'>What we have for you</h2>
      {/* binding */}
      <h2 className='text-primary'>{loading}</h2>
      <h2 className='text-danger'>{error}</h2>

      {/* map the array */}
      {products.map((product)=>(

      <div className="col-md-3 justify-content-center">
        
        <div className="card shadow">
          <img src={imgurl+product.product_photo} alt="" width="100%" height="250px" />

          <div className="card-body">
            <h5 className='mt-3'>{product.product_name}</h5>
            <p className='text-muted'>{product.product_description}</p>
            <p className='text-warning'>{product.product_cost}</p><br />
            <button className='btn btn-outline-danger w-100' onClick={()=>navigate("/mpesa",{state:{product}})}>Purchase now</button>
          </div>

        </div>
        <br />
      </div>
      ))}
    
    </div>
  
  )
}

export default Getproduct