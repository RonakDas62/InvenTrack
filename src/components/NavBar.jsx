import React from 'react'
import { NavLink } from 'react-router-dom'

const NavBar = () => {
    return (
        <nav className="relative w-full bg-white shadow-[0_4px_24px_0_rgba(34,41,47,0.1)] px-6 py-4 flex items-center justify-between sticky top-0 z-50">
            {/* Left Side: Logo */}
            <div className="text-[#5e5873] font-bold text-xl tracking-wide flex items-center gap-3">
                <div className="w-8 h-8 rounded bg-[#7367f0] text-white flex items-center justify-center shadow-sm">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M3 5a2 2 0 012-2h10a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V5zm11 1H6v8l4-2 4 2V6z" clipRule="evenodd" />
                    </svg>
                </div>
                NavBar
            </div>
            
            {/* Center: Navigation Links */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center gap-8 hidden sm:flex">
                <NavLink 
                    to="/" 
                    className={({isActive}) => `font-medium transition-colors ${isActive ? 'text-[#7367f0]' : 'text-[#6e6b7b] hover:text-[#7367f0]'}`}
                >
                    Home
                </NavLink>
                <NavLink 
                    to="/admin" 
                    className={({isActive}) => `font-medium transition-colors ${isActive ? 'text-[#7367f0]' : 'text-[#6e6b7b] hover:text-[#7367f0]'}`}
                >
                    Admin
                </NavLink>
            </div>

            {/* Right Side: Icons & Profile */}
            <div className="flex items-center gap-4">
                <NavLink 
                    to="/admin/dashboard" 
                    className="bg-[#7367f0] text-white px-5 py-2 rounded-lg text-sm font-medium shadow-[0_4px_14px_0_rgba(115,103,240,0.39)] hover:bg-[#5e50ee] hover:-translate-y-0.5 transition-all duration-300 mr-2"
                >
                    Dashboard
                </NavLink>
                <button className="text-[#6e6b7b] hover:text-[#7367f0] transition-colors p-2 rounded-full hover:bg-gray-100 flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                </button>
                <div className="w-9 h-9 rounded-full bg-[#f8f8f8] border-2 border-transparent hover:border-[#7367f0] cursor-pointer flex items-center justify-center transition-all duration-300">
                    <span className="text-[#7367f0] font-bold text-sm">U</span>
                </div>
            </div>
        </nav>
    )
}

export default NavBar