"use client"
import { cartContext } from '@/context/CartContext';
import Image from 'next/image'
import React ,{useState , useEffect , useContext} from 'react'
const CartProductCard = ({product , toast}) => {
    console.log(product);
   const {cart , setcart} = useContext(cartContext); 
   const [count, setCount] = useState(product.quantity)
   const [enabled, setenabled] = useState(true)
   useEffect(() => {
     setenabled(count != product.quantity)
   }, [count])
   
      async function updateProduct(prodId){
          try{
          let res = await fetch("http://127.0.0.1:3001/update_quantity" , {
              method : "PATCH" ,   headers: {
        "Content-Type": "application/json",
      },  body : JSON.stringify({
                  userId : localStorage.getItem("userId") ,
                  productId : prodId ,
                  quantity : count ,
              })
      
      })
      let data = res.json();
      if(res.ok){
        toast("Changes saved!")
        setenabled(false)
        setcart(cart.map((p)=>{
            return(
                p.productId === prodId ? {
                    ...p , quantity : count
                } : p
            )
        }))
      }
      console.log(data);
  }
  catch(e){
      console.log(e)
      toast("Failed to save changes!")
  }
  }
   async function deleteProduct(prod){
     try{
       let res = await fetch(`http://127.0.0.1:3001/delete_product/${prod.productId}` , {
        method : "DELETE" , headers : {
            "userid" : localStorage.getItem("userId")
        }
       })
       let data = await res.json();
       console.log(data);
       if(res.ok){
        toast("Product deleted!")
        setcart(cart.filter((p)=>{
            return(
             p.productId !== prod.productId
            )
        }))
       } 
    }

     catch(e){
        console.log(e)
        toast("Failed to delete product!")
     }
   }

    return (
      <div className='flex w-full px-[10vmax] items-center'>
      <div className="relative w-[10vmax] h-[20vmin] bg-blue-100">
        <Image src={product.image} fill alt='product' className='object-cover'/>
      </div>
      <div className='w-full px-2 flex flex-col gap-2'>
      <div className='flex items-center w-full gap-3 justify-between'>
      <div>
          {product.title}
      </div>
      
          <div className='flex gap-3 items-center'>
              <button className='text-3xl' onClick={()=>{
                  if(count > 1){
                  setCount(count-1)
                  }
              }}>-</button>
              <div className='text-2xl'>{count}</div>
              <button className='text-3xl' onClick={() =>{
                  setCount(count+1)
              }}>+</button>
          </div>
          </div>
          <div>
          ₹{product.price}
      </div>
          <div className='flex gap-3'>
              <button disabled={!enabled} onClick={() => {
               updateProduct(product.productId)
              }} className='bg-blue-500 disabled:bg-gray-500 text-white px-3 py-1 rounded hover:bg-blue-600'>
                  Save Changes
              </button>
              <button onClick={()=>{
                deleteProduct(product)
              }} className='bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600'>Remove</button>
          </div>
          </div>
      </div>
      
    )
}

export default CartProductCard
