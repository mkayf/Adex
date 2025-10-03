import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Header from './components/Header'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Products from './pages/Products'
import Product from './pages/Product'
import Login from './pages/Login'
import HomeLayout from './layouts/HomeLayout'
import AuthLayout from './layouts/AuthLayout'
import Resturent from './pages/restaurent/Resturent'

function App() {

  return (
    <>
      <Routes>
        <Route path='/' element={<HomeLayout />}>
          <Route index element={<Home />} />
          <Route path='about' element={<About />} />
          <Route path='contact' element={<Contact />} />
          <Route path='products' element={<Products />} />
          <Route path='product/:id' element={<Product />} />
        </Route>

        <Route path='/auth' element={<AuthLayout />}>
          <Route path='login' element={<Login />} />
          
        </Route>

        <Route path='/resturent' element={<Resturent />} />

      </Routes>
    </>
  )
}

export default App
