import React from 'react'
import { Link, Outlet } from 'react-router-dom'

const Product = () => {
  return (
    <div>
      <div className='flex gap-10 justify-center py-4 '>
        <Link to='/product/men'>Men's</Link>
        <Link to='/product/women'>Women</Link>
      </div>
        <h1>Product page</h1>
        <Outlet/>
    </div>
  )
}

export default Product