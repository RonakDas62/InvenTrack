import React from 'react'
import { Link, useLocation } from 'react-router-dom'

const SideBar = () => {
    const location = useLocation();

    const isActive = (path) => {
        return location.pathname === path;
    };

    const linkClass = (path) => {
        return `block px-4 py-2.5 rounded-lg font-bold text-sm transition-all duration-300 ${
            isActive(path) 
                ? 'bg-[#7367f0] text-white shadow-md shadow-[#7367f0]/25' 
                : 'text-[#6e6b7b] hover:bg-[#7367f0]/10 hover:text-[#7367f0]'
        }`;
    };

    return (
        <aside className="h-full flex flex-col md:flex-col py-4 md:py-6 px-4">
            <div id="logo" className="mb-4 md:mb-8 px-4 flex items-center gap-3 justify-center md:justify-start">
                <div className="w-8 h-8 rounded bg-[#7367f0] text-white flex items-center justify-center shadow-sm">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M3 5a2 2 0 012-2h10a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V5zm11 1H6v8l4-2 4 2V6z" clipRule="evenodd" />
                    </svg>
                </div>
                <span className="text-[#5e5873] font-bold text-xl tracking-wide">InvenTrack</span>
            </div>
            <ul className="flex flex-row md:flex-col gap-2 flex-wrap justify-center md:justify-start">
                <li className="flex-1 min-w-[100px] text-center md:text-left">
                    <Link to="/admin/dashboard" className={linkClass('/admin/dashboard')}>Dashboard</Link>
                </li>
                <li className="flex-1 min-w-[100px] text-center md:text-left">
                    <Link to="/admin/product" className={linkClass('/admin/product')}>Product</Link>
                </li>
                <li className="flex-1 min-w-[100px] text-center md:text-left">
                    <Link to="/admin/category" className={linkClass('/admin/category')}>Category</Link>
                </li>
                <li className="flex-1 min-w-[100px] text-center md:text-left">
                    <Link to="/admin/orders" className={linkClass('/admin/orders')}>Order</Link>
                </li>
            </ul>
        </aside>
    )
}

export default SideBar