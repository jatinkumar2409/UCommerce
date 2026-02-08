"use client"
import React , {useState} from 'react'
import Image from 'next/image'
import { useContext } from 'react'
import { cartContext } from '@/context/CartContext'
const ProductCard = ({product , toast}) => {
    const {cart , setcart} = useContext(cartContext);
    const [count, setCount] = useState(1)
    async function addToCart(prod){
        try{
        let res = await fetch("http://127.0.0.1:3001/add_product" , {
            method : "POST" , headers: {
        "Content-Type": "application/json",
    },  body : JSON.stringify({
                productId : prod.id ,
                title : prod.title ,
                image : prod.image ,
                price : prod.price ,
                quantity : count ,
                userId : localStorage.getItem("userId") ,
            })
    
    })
    let data = res.json();
    console.log(data);
    if(res.ok){
       toast("Product Added !") 
       setcart([...cart , {productId : prod.title , 
        title : prod.title ,
        image : prod.image , 
        price : prod.price ,
        quantity : count
       }])
    }
}
catch(e){
    console.log(e.message)
    toast("Failed to add Product !")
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
        <div>
            <button onClick={() => {
             addToCart(product)
            }} className='bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600'>
                Add to Cart
            </button>
        </div>
        </div>
    </div>
    
  )
}

export default ProductCard
