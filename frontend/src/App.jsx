import React from 'react'
import Header from './Components/Header'
import Footer from './Components/Footer'
import { Outlet, useLocation } from 'react-router-dom'
import { ToastContainer } from 'react-toastify';
// import { useEffect } from 'react';
import { useGetcartQuery } from './slices/cartApiSlice';
const App = () => {

  const location = useLocation();
  const isFullWidth = location.pathname === "/products"
  console.log(isFullWidth);

  // useEffect(()=>{

  // })

  return (
    <>
      <Header />
      <ToastContainer position='top-center' />
      <main className={isFullWidth ? "w-full min-h-lvh" : "container mx-auto min-h-lvh"}>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

export default App