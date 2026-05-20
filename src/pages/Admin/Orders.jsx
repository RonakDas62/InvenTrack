import React, { useState } from 'react'

const Order = ({ orders = [], setOrders }) => {
    const [editIndex, setEditIndex] = useState(null);
    const [orderName, setOrderName] = useState('');
    const [customerName, setCustomerName] = useState('');
    const [productName, setProductName] = useState('');
    const [quantity, setQuantity] = useState('');
    const [orderDate, setOrderDate] = useState('');

    const handleEdit = (index) => {
        const order = orders[index];
        setEditIndex(index);
        setOrderName(order.orderName || '');
        setCustomerName(order.customerName || '');
        setProductName(order.productName || '');
        setQuantity(order.quantity || '');
        setOrderDate(order.orderDate || '');
        // Scroll to form
        document.getElementById('orderForm')?.scrollIntoView({ behavior: 'smooth' });
    };

    const handleDelete = (index) => {
        if (window.confirm('Are you sure you want to delete this order?')) {
            setOrders(orders.filter((_, i) => i !== index));
            if (editIndex === index) {
                cancelEdit();
            }
        }
    };

    const cancelEdit = () => {
        setEditIndex(null);
        setOrderName('');
        setCustomerName('');
        setProductName('');
        setQuantity('');
        setOrderDate('');
    };

    function handleSubmit(e) {
        e.preventDefault();
        const data = {
            orderName,
            customerName,
            productName,
            quantity,
            orderDate
        };

        if (editIndex !== null) {
            const updated = [...orders];
            updated[editIndex] = data;
            setOrders(updated);
            setEditIndex(null);
        } else {
            setOrders([...orders, data]);
        }

        // Reset
        setOrderName('');
        setCustomerName('');
        setProductName('');
        setQuantity('');
        setOrderDate('');
    }

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            {/* Header */}
            <div id="orderHeader" className="flex justify-between items-center bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <div>
                    <h2 className="text-2xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-[#7367f0] to-[#ce9ffc]">Order Management</h2>
                    <p className="text-sm text-gray-500 mt-1 font-medium">Create and manage your customer orders seamlessly.</p>
                </div>
            </div>

            {/* Form */}
            <div id="orderForm" className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300">
                <div className="flex items-center gap-3 mb-8 border-b border-gray-100 pb-5">
                    <div className="p-2.5 bg-[#7367f0]/10 rounded-xl">
                        <svg className="w-5 h-5 text-[#7367f0]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path>
                        </svg>
                    </div>
                    <h3 className="text-xl font-bold text-gray-800">
                        {editIndex !== null ? 'Edit Order' : 'Create New Order'}
                    </h3>
                </div>
                
                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                    <label className="flex flex-col gap-2 group">
                        <span className="text-sm font-semibold text-gray-600 group-focus-within:text-[#7367f0] transition-colors">Order ID / Name</span>
                        <input 
                            type="text" 
                            value={orderName}
                            onChange={(e) => setOrderName(e.target.value)}
                            className="border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#7367f0] focus:ring-4 focus:ring-[#7367f0]/15 transition-all text-gray-700 bg-gray-50/50 focus:bg-white" 
                            placeholder="e.g. ORD-2023-001" 
                            required 
                        />
                    </label>
                    <label className="flex flex-col gap-2 group">
                        <span className="text-sm font-semibold text-gray-600 group-focus-within:text-[#7367f0] transition-colors">Customer Name</span>
                        <input 
                            type="text" 
                            value={customerName}
                            onChange={(e) => setCustomerName(e.target.value)}
                            className="border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#7367f0] focus:ring-4 focus:ring-[#7367f0]/15 transition-all text-gray-700 bg-gray-50/50 focus:bg-white" 
                            placeholder="e.g. John Doe" 
                            required 
                        />
                    </label>
                    <label className="flex flex-col gap-2 group">
                        <span className="text-sm font-semibold text-gray-600 group-focus-within:text-[#7367f0] transition-colors">Product Name</span>
                        <input 
                            type="text" 
                            value={productName}
                            onChange={(e) => setProductName(e.target.value)}
                            className="border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#7367f0] focus:ring-4 focus:ring-[#7367f0]/15 transition-all text-gray-700 bg-gray-50/50 focus:bg-white" 
                            placeholder="e.g. Premium Widget" 
                            required 
                        />
                    </label>
                    <label className="flex flex-col gap-2 group">
                        <span className="text-sm font-semibold text-gray-600 group-focus-within:text-[#7367f0] transition-colors">Quantity</span>
                        <input 
                            type="number" 
                            min="1" 
                            value={quantity}
                            onChange={(e) => setQuantity(e.target.value)}
                            className="border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#7367f0] focus:ring-4 focus:ring-[#7367f0]/15 transition-all text-gray-700 bg-gray-50/50 focus:bg-white" 
                            placeholder="e.g. 1" 
                            required 
                        />
                    </label>
                    <label className="flex flex-col gap-2 group md:col-span-2">
                        <span className="text-sm font-semibold text-gray-600 group-focus-within:text-[#7367f0] transition-colors">Order Date</span>
                        <input 
                            type="date" 
                            value={orderDate}
                            onChange={(e) => setOrderDate(e.target.value)}
                            className="border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#7367f0] focus:ring-4 focus:ring-[#7367f0]/15 transition-all text-gray-700 bg-gray-50/50 focus:bg-white" 
                            required 
                        />
                    </label>
                    
                    <div className="md:col-span-2 flex justify-end gap-3 mt-4 pt-6 border-t border-gray-100">
                        {editIndex !== null && (
                            <button 
                                type="button" 
                                onClick={cancelEdit}
                                className="border border-gray-300 text-gray-600 px-6 py-3 rounded-xl font-bold hover:bg-gray-50 transition-all duration-300"
                            >
                                Cancel Edit
                            </button>
                        )}
                        <button 
                            type="submit" 
                            className="bg-gradient-to-r from-[#7367f0] to-[#9e95f5] text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-[#7367f0]/25 hover:shadow-[#7367f0]/40 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 flex items-center gap-2"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                            </svg>
                            {editIndex !== null ? 'Update Order' : 'Add Order'}
                        </button>
                    </div>
                </form>
            </div>

            {/* Table */}
            <div id="orderList" className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow duration-300">
                <div className="bg-gray-50/80 p-5 border-b border-gray-100 flex justify-between items-center">
                    <h3 className="text-lg font-bold text-gray-800">Recent Orders</h3>
                    <span className="px-3 py-1 bg-[#7367f0]/10 text-[#7367f0] rounded-full text-xs font-bold border border-[#7367f0]/20">
                        {orders ? orders.length : 0} Total
                    </span>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-widest border-b border-gray-100">
                                <th className="py-5 px-6 font-bold">Order Name</th>
                                <th className="py-5 px-6 font-bold">Customer Name</th>
                                <th className="py-5 px-6 font-bold">Product Name</th>
                                <th className="py-5 px-6 font-bold text-center">Quantity</th>
                                <th className="py-5 px-6 font-bold">Order Date</th>
                                <th className="py-5 px-6 font-bold text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {orders && orders.length > 0 ? (
                                orders.map((order, index) => (
                                    <tr key={index} className="hover:bg-[#7367f0]/[0.02] group transition-colors duration-200">
                                        <td className="py-4 px-6 text-gray-800 font-bold">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-lg bg-[#7367f0]/10 text-[#7367f0] flex items-center justify-center font-bold text-xs border border-[#7367f0]/20">
                                                    #{index + 1}
                                                </div>
                                                {order.orderName}
                                            </div>
                                        </td>
                                        <td className="py-4 px-6 text-gray-600 font-semibold">
                                            <div className="flex items-center gap-2">
                                                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center text-xs font-bold text-gray-600 uppercase shadow-sm border border-gray-200">
                                                    {order.customerName ? order.customerName.charAt(0) : '?'}
                                                </div>
                                                {order.customerName}
                                            </div>
                                        </td>
                                        <td className="py-4 px-6 text-gray-600 font-medium">{order.productName}</td>
                                        <td className="py-4 px-6 text-center">
                                            <span className="inline-flex items-center justify-center min-w-[2rem] px-2.5 py-1 bg-gray-100 text-gray-700 rounded-md text-xs font-bold group-hover:bg-[#7367f0] group-hover:text-white transition-colors duration-300">
                                                {order.quantity}
                                            </span>
                                        </td>
                                        <td className="py-4 px-6">
                                            <span className="px-3 py-1.5 rounded-lg bg-blue-50 text-blue-600 text-xs font-bold border border-blue-100 shadow-sm">
                                                {order.orderDate}
                                            </span>
                                        </td>
                                        <td className="py-4 px-6 text-right">
                                            <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                                                <button 
                                                    type="button" 
                                                    onClick={() => handleEdit(index)}
                                                    className="p-2 text-gray-400 hover:text-[#7367f0] hover:bg-[#7367f0]/10 rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-[#7367f0]/50" 
                                                    title="Edit"
                                                >
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                                    </svg>
                                                </button>
                                                <button 
                                                    type="button" 
                                                    onClick={() => handleDelete(index)}
                                                    className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-red-500/50" 
                                                    title="Delete"
                                                >
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                    </svg>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="6" className="py-16 text-center">
                                        <div className="flex flex-col items-center justify-center gap-4">
                                            <div className="w-20 h-20 rounded-full bg-gray-50 flex items-center justify-center border border-gray-100 shadow-sm">
                                                <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"></path>
                                                </svg>
                                            </div>
                                            <div>
                                                <p className="text-gray-600 font-bold text-lg">No orders found</p>
                                                <p className="text-gray-400 text-sm mt-1">Get started by creating your first order.</p>
                                            </div>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

export default Order