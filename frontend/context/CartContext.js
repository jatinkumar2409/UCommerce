"use client"
import { createContext , useState } from "react";

 export const cartContext = createContext();

 export const CartProvider = ({children}) =>{
   const [cart, setcart] = useState([]);
   return (
    <cartContext.Provider value = {{cart , setcart}}>
      {children}
    </cartContext.Provider>
   )   
 }