import React from "react";
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import {BrowserRouter, Routes, Route } from "react-router-dom";


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
       <Routes>
        <Route path='/' element={<Nav/>} />
       </Routes>
        <Hero/>
      </BrowserRouter>

    </>
  )
}

export default App
