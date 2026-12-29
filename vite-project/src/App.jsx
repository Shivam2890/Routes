import React from 'react'
import { BrowserRouter, Route, Routes } from "react-router-dom";
import './App.css'
import Home from './pages/Home';
import About from './pages/About';
import Products from './pages/Products';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Mobiles from './pages/products/Mobiles';
import Laptops from './pages/products/Laptops';
import Monitors from './pages/products/Monitors';
import LogIn from './components/LogIn';
import ProtectedLayout from './components/ProtectedLayout';
import LoginProtectedLayout from './components/LoginProtectedLayout';


const App = () => {

  return (
    <>
      <BrowserRouter >
        {/* <Navbar /> */}

        <Routes>
          <Route element={<LoginProtectedLayout />} >
            <Route path='/login' element={<LogIn />} />
          </Route>
        </Routes>

        <Routes>



          {/* Protecteed routes */}
          <Route element={<ProtectedLayout />}>
          <Route path='/' element={<Home />} />

            <Route path='/About' element={<About />} />
            <Route path='/Products' element={<Products />}>
              <Route path='mobiles' element={<Mobiles />} />
              <Route path='laptops' element={<Laptops />} />
              <Route path='monitors' element={<Monitors />} />
              <Route />
              <Route />
            </Route>

          </Route>

        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  )
}

export default App