import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import NavBar from './components/NavBar'
import Footer from './components/Footer'

import Home from './pages/home/Home'
import Admin from './pages/Admin/Admin'

const App = () => {
    return (
        <BrowserRouter>
            <NavBar />
            <Routes>
                <Route path='/' element={<Home />} />
                <Route path='/admin/*' element={<Admin />} />
            </Routes>
            < Footer />
        </BrowserRouter>
    )
}

export default App