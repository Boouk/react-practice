import { useState } from 'react'
import { useEffect } from 'react'
import axsios from 'axios'
import 'tailwindcss'
import Home from './pages/home'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Usercard from './components/usercard'
import Userdetails from './pages/userDetails'

function App() {
  return (
 <BrowserRouter>
 <Home />
    <Usercard />
      <Routes>
        <Route path="/users" element={<Userdetails/>} />
        <Route path="/user/:id" element={<Userdetails/>} />
      </Routes>
    </BrowserRouter>
  
  )
}


export default App
