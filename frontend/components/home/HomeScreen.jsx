"use client"
import React ,{useEffect , useState} from 'react'
import { v4 as uuidv4 } from 'uuid';
import { ToastContainer, toast } from 'react-toastify';
import ProductCard from './ProductCard'
const HomeScreen = () => {
    const [products, setProducts] = useState([])
    const [status, setstatus] = useState("LOADING")
    const [error, seterror] = useState("")
     function showToast(message){
      return(
        toast(message)
      )
     }
    useEffect(() => {
        const fetchProducts = async() =>{
     try{
      let res = await fetch("https://fakestoreapi.com/products")
      let data = await res.json()
      if(res.ok){
        if(!localStorage.getItem("userId")){
       const userId = uuidv4();
        localStorage.setItem("userId" , userId.toString());
        }
      }
      setProducts(data)
      setstatus("SUCCESS")
      console.log(data)
        }catch(e){
            setstatus("ERROR")
            console.log(e)
            seterror(e.mesage || "Something went wrong")
        }
        }
        fetchProducts()
    }, [])
    
  return (
    <div>
      { status == "LOADING" && (<div className='w-full h-full justify-center items-center'>
        Loading ...
      </div>)
      }
      { status == "ERROR" && (<div className='w-full h-full justify-center items-center'>
        Error loading data : {error}
      </div>)
      }
      {
        status == "SUCCESS" && (<div  className='flex flex-col gap-2'>
            {
                products.map((prod , i) =>{
                 return(<div key={prod.id}>
                    <div>
                       <ProductCard product = {prod} toast ={showToast}/>
                    </div>
                  </div>
                 )
                })
            }
        </div>)
      }
      <ToastContainer/>
    </div>
  )
}

export default HomeScreen
