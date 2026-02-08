import React from 'react'
import Link from 'next/link'
const Navbar = () => {
  return (
    <div className='bg-blue-600'>
      <ul className=' py-3 px-6 flex text-white items-center gap-6'>
        <li>
            <div className='font-mono text-2xl'>
       <Link href={"/"}>
         UCommerce
        </Link>
            </div>
        </li>
        <li>
           <Link href={"/"}>
         Home
        </Link>
        </li>
        <li>
        <Link href={"/cart"}>
         Cart
        </Link>
         
        </li>
      </ul>
    </div>
  )
}

export default Navbar
