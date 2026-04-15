import React from 'react'
import Navbr from './components/Navbr'
import Home from './pages/Home'
import About from './pages/About'
import Product from './pages/Product'
import Footer from './components/Footer'
import { Route, Routes } from 'react-router-dom'
import Notfount from './pages/Notfount'
import Mens from './pages/Mens'
import Women from './pages/Women'

const App = () => {
  return (
    <div className='h-screen bg-black text-white'>
      <Navbr />

      <Routes>
        <Route path='/' element={<Home />}></Route>
        <Route path='/about' element={<About />}></Route>
        <Route path='/product' element={<Product />}></Route>
          <Route path='men' element={<Mens />}>
          <Route path='women' element={<Women />}/>
        <Route path='*' element={<Notfount />}/>
        </Route>
        
        </Routes>
      <Footer />
    </div>
  )
}

export default App