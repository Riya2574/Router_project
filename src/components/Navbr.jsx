import React from 'react'
import { Link } from 'react-router-dom'

const Navbr = () => {
  return (
    <div className='flex py-4 px-8 bg-cyan-900 justify-between items-center '>
        <h2 className='text-xl font-bold'> RIYA COLLECTION</h2>
        <div className='flex gap-8'>
            <Link className='text-xl font-medium' to='/'>Home</Link>
            <Link className='text-lg font-medium' to='/product'>Product</Link>
            <Link className='text-xl font-medium' to='/About'>About</Link>
        </div>
    </div>
  )
}

export default Navbr
