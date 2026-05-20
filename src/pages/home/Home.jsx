import React from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
    return (
        <div className="min-h-[calc(100vh-80px)] bg-[#f8f8f8] flex flex-col">
            {/* Hero Section */}
            <div id="heroSection" className="flex-1 flex flex-col items-center text-center px-6 pt-20 pb-12">
                <div className="max-w-4xl mx-auto flex flex-col items-center">
                    <span className="text-[#7367f0] font-bold tracking-widest uppercase text-xs mb-6 bg-[#7367f0]/10 px-4 py-2 rounded-full">
                        Welcome to InvenTrack
                    </span>
                    
                    <h1 className="text-4xl md:text-6xl font-extrabold text-[#5e5873] leading-tight mb-4">
                        The Inventory Management System By InvenTrack
                    </h1>
                    
                    <h2 className="text-xl md:text-2xl font-semibold text-[#7367f0] mb-6">
                        Your One-Stop Solution for Inventory Management
                    </h2>
                    
                    <p className="text-lg text-[#6e6b7b] max-w-2xl mb-10 leading-relaxed">
                        Efficiently manage your inventory with our advanced inventory management system. Track stock levels, analyze trends, and streamline your operations.
                    </p>
                    
                    <div className="flex flex-col sm:flex-row gap-4 mb-16">
                        <Link to="/dashboard" className="bg-[#7367f0] text-white px-8 py-3.5 rounded-lg text-lg font-semibold shadow-[0_4px_14px_0_rgba(115,103,240,0.39)] hover:bg-[#5e50ee] hover:shadow-[0_6px_20px_rgba(115,103,240,0.23)] hover:-translate-y-1 transition-all duration-300">
                            Get Started
                        </Link>
                        <button className="bg-white text-[#7367f0] border border-[#7367f0]/20 px-8 py-3.5 rounded-lg text-lg font-semibold shadow-sm hover:bg-gray-50 hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2">
                            <span>Explore Images</span>
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                        </button>
                    </div>

                    {/* Dashboard/Hero Image */}
                    <div className="w-full max-w-5xl rounded-xl shadow-2xl overflow-hidden border border-gray-100 bg-white">
                        <img 
                            src="/hero-image.png" 
                            alt="Inventory Dashboard Illustration" 
                            className="w-full h-auto object-cover"
                        />
                    </div>
                </div>
            </div>

            {/* Footer Section specific to Home Page */}
            <footer className="bg-white border-t border-gray-200 py-10 mt-12">
                <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded bg-[#7367f0] text-white flex items-center justify-center shadow-sm">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M3 5a2 2 0 012-2h10a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V5zm11 1H6v8l4-2 4 2V6z" clipRule="evenodd" />
                            </svg>
                        </div>
                        <span className="text-[#5e5873] font-bold text-lg tracking-wide">InvenTrack</span>
                    </div>
                    <p className="text-[#6e6b7b] text-sm">
                        &copy; {new Date().getFullYear()} InvenTrack. All rights reserved.
                    </p>
                    <div className="flex gap-4">
                        <span className="text-[#6e6b7b] hover:text-[#7367f0] cursor-pointer text-sm font-medium transition-colors">Privacy Policy</span>
                        <span className="text-[#6e6b7b] hover:text-[#7367f0] cursor-pointer text-sm font-medium transition-colors">Terms of Service</span>
                    </div>
                </div>
            </footer>
        </div>
    )
}

export default Home