"use client"
import React ,{useEffect , useState , useContext} from 'react'
import CartProductCard from './CartProductCard'
import { ToastContainer, toast } from 'react-toastify';
import { cartContext } from '@/context/CartContext';

const CartScreen = () => {
  const {cart , setcart} = useContext(cartContext);
  const [status, setstatus] = useState("LOADING")
  const [error, seterror] = useState("")
  const [enabled, setEnabled] = useState(false)
  useEffect(() => {
   setEnabled(cart.length > 0) 
  }, [cart])
  
    function showToast(message){
    return (
      toast(message)
    )
  }
  async function clearCart(){
     try{
      let res = await fetch("http://127.0.0.1:3001/clear_cart" , {
        method : "DELETE" , headers:{
          userid : localStorage.getItem("userId")
        }
      })
      if(res.ok){
        showToast("Cart cleared")
        setcart([]);

      }
     }
     catch(e){
      console.log(e)
        showToast("Failed to clear the cart")
     }
  }

  useEffect(() => {
    async function loadCart(){
       try{
         let res = await fetch("http://127.0.0.1:3001/load_products" , {
          method : "GET" , headers :{
            userid : localStorage.getItem("userId")
          }
          
         })
         let data = await res.json();
         console.log("the value of data is " , data);
         if(res.ok){
          setcart(data)
          setstatus("SUCCESS")
         }
       }catch(e){
        console.log(e)
        setstatus("ERROR")
        seterror(e.message || "Something went wrong")
       }

    }
    loadCart();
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
        status == "SUCCESS" && (
        <div className='w-full'>
          <div className='w-full flex justify-end-safe px-[10vmax] py-3'>
            <button disabled={!enabled} onClick={() =>{
              clearCart()
            }} className=' disabled:bg-gray-500 bg-blue-500 text-white px-3 py-1 rounded'>Clear Cart</button>
          </div>
        <div  className='flex flex-col gap-2'>
            {
              cart.length == 0 ? (<div> Cart is Empty </div>) : 
                cart.map((prod , i) =>{
                 return(<div key={prod.productId}>
                    <div>
                       <CartProductCard product = {prod} toast ={showToast}/>
                    </div>
                  </div>
                 )
                })
            }
        </div>
        </div>)
      }
      <ToastContainer/>
    </div>
  )
}

export default CartScreen
