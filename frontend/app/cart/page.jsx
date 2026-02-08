import React from 'react'
import { CartProvider } from "@/context/CartContext";
import CartScreen from '@/components/cart/CartScreen'
import Navbar from '@/components/generic/Navbar'
const page = () => {
  return (
    <div>
      <CartProvider>
        <Navbar/>
      <CartScreen/>
      </CartProvider>
    </div>
  )
}

export default page
