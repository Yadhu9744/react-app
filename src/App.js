// import React from 'react'
import Navbar from './components/Navbar'
import { CartProvider } from './context/CartContext'
import { BrowserRouter, Route,  Routes } from 'react-router-dom'

import Home from './pages/Home'
import ProductList from './pages/ProductList'
import ProductDetailPage from './pages/ProductDetailPage'
import CartPage from './pages/CartPage'
import AboutUs from './pages/AboutUs'
import ContactUs from './pages/ContactUs'

export default function App() {
  return (
    <div>
        <CartProvider>
            <BrowserRouter>
            <Navbar/>
          

            
                <Routes>
                    <Route path='/'element={<Home/>}/>
                    <Route path='/productlist'element={<ProductList/>}/>
                    <Route path='/product/:id' element ={<ProductDetailPage/>}/>
                    <Route path='/Cart' element ={<CartPage/>}/>
                     <Route path='/About' element ={<AboutUs/>}/>
                     <Route path='/contact' element={<ContactUs/>}/>

                </Routes>
            
              
            </BrowserRouter>
         
       

        </CartProvider>
      
    </div>
  )
}

