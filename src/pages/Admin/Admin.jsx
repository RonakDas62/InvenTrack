import React from 'react'
import SideBar from '../../components/SideBar'
import { Route, Routes } from 'react-router-dom'
import Dashboard from './Dashboard'
import Product from './Product'
import Category from './Category'
import Order from './Orders'
import { useState } from 'react'

const Admin = () => {
    let [products, setProducts] = useState([]);
    let [categories, setCategories] = useState([]);
    let [orders, setOrders] = useState([]);
    return (
        <div className="bg-[#f8f8f8] min-h-[calc(100vh-80px)]">
            <div className="bg-white px-6 md:px-8 py-4 flex justify-between items-center shadow-sm relative z-20 border-b border-gray-100">
                <h2 className="text-[#5e5873] font-bold text-xl">Admin Panel</h2>
                <span>
                    <button className="bg-[#7367f0] text-white text-sm font-semibold px-6 py-2 rounded-lg shadow-[0_4px_14px_0_rgba(115,103,240,0.39)] hover:bg-[#5e50ee] hover:-translate-y-0.5 transition-all">
                        Account
                    </button>
                </span>
            </div>
            <div id="adminContainer" className="flex flex-col md:flex-row">
                <div className="SidePannel bg-white shadow-[0_4px_24px_0_rgba(34,41,47,0.1)] z-10 w-full md:w-64 min-h-0 md:min-h-[calc(100vh-145px)] border-b md:border-b-0 md:border-r border-gray-100 animate-in slide-in-from-left duration-300">
                    <SideBar />
                </div>
                <div className="displayPannel flex-1 p-4 md:p-8 overflow-x-hidden">
                    <Routes>
                        <Route index element={<Dashboard orders={orders} products={products} categories={categories} />} />
                        <Route path='dashboard' element={<Dashboard orders={orders} products={products} categories={categories} />} />
                        <Route path='product' element={<Product products={products} setProducts={setProducts} categories={categories} />} />
                        <Route path='category' element={<Category categories={categories} setCategories={setCategories} />} />
                        <Route path='orders' element={<Order orders={orders} setOrders={setOrders} />} />
                    </Routes>
                </div>
            </div>
        </div>
    )
}

export default Admin