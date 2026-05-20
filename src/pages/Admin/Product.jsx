import React, { useState } from 'react'

const Product = ({ products = [], setProducts, categories = [] }) => {
    const [editIndex, setEditIndex] = useState(null);
    const [name, setName] = useState('');
    const [poster, setPoster] = useState('');
    const [price, setPrice] = useState('');
    const [category, setCategory] = useState('');

    const handleEdit = (index) => {
        const product = products[index];
        setEditIndex(index);
        setName(product.name || '');
        setPoster(product.poster || '');
        setPrice(product.price || '');
        setCategory(product.category || '');
        // Scroll to form
        document.getElementById('productForm')?.scrollIntoView({ behavior: 'smooth' });
    };

    const handleDelete = (index) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            setProducts(products.filter((_, i) => i !== index));
            if (editIndex === index) {
                cancelEdit();
            }
        }
    };

    const cancelEdit = () => {
        setEditIndex(null);
        setName('');
        setPoster('');
        setPrice('');
        setCategory('');
    };

    function handleSubmit(e) {
        e.preventDefault();
        const data = {
            name,
            poster,
            price,
            category
        };

        if (editIndex !== null) {
            const updated = [...products];
            updated[editIndex] = data;
            setProducts(updated);
            setEditIndex(null);
        } else {
            setProducts([...products, data]);
        }

        // Reset state
        setName('');
        setPoster('');
        setPrice('');
        setCategory('');
    }

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            {/* Header */}
            <div id="productHeader" className="flex justify-between items-center bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <div>
                    <h2 className="text-2xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-[#7367f0] to-[#ce9ffc]">Product Management</h2>
                    <p className="text-sm text-gray-500 mt-1 font-medium">Manage your products inventory, pricing, and category classification.</p>
                </div>
            </div>

            {/* Form */}
            <div id="productForm" className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300">
                <div className="flex items-center gap-3 mb-8 border-b border-gray-100 pb-5">
                    <div className="p-2.5 bg-[#7367f0]/10 rounded-xl">
                        <svg className="w-5 h-5 text-[#7367f0]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path>
                        </svg>
                    </div>
                    <h3 className="text-xl font-bold text-gray-800">
                        {editIndex !== null ? 'Edit Product' : 'Add New Product'}
                    </h3>
                </div>

                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                    <label className="flex flex-col gap-2 group">
                        <span className="text-sm font-semibold text-gray-600 group-focus-within:text-[#7367f0] transition-colors">Product Name</span>
                        <input 
                            type="text" 
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#7367f0] focus:ring-4 focus:ring-[#7367f0]/15 transition-all text-gray-700 bg-gray-50/50 focus:bg-white" 
                            placeholder="e.g. Premium Wireless Headphones" 
                            required 
                        />
                    </label>
                    <label className="flex flex-col gap-2 group">
                        <span className="text-sm font-semibold text-gray-600 group-focus-within:text-[#7367f0] transition-colors">Product Poster URL</span>
                        <input 
                            type="url" 
                            value={poster}
                            onChange={(e) => setPoster(e.target.value)}
                            className="border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#7367f0] focus:ring-4 focus:ring-[#7367f0]/15 transition-all text-gray-700 bg-gray-50/50 focus:bg-white" 
                            placeholder="https://images.unsplash.com/photo-..." 
                            required 
                        />
                    </label>
                    <label className="flex flex-col gap-2 group">
                        <span className="text-sm font-semibold text-gray-600 group-focus-within:text-[#7367f0] transition-colors">Product Price ($)</span>
                        <input 
                            type="number" 
                            step="0.01" 
                            min="0" 
                            value={price}
                            onChange={(e) => setPrice(e.target.value)}
                            className="border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#7367f0] focus:ring-4 focus:ring-[#7367f0]/15 transition-all text-gray-700 bg-gray-50/50 focus:bg-white" 
                            placeholder="0.00" 
                            required 
                        />
                    </label>
                    <label className="flex flex-col gap-2 group">
                        <span className="text-sm font-semibold text-gray-600 group-focus-within:text-[#7367f0] transition-colors">Product Category</span>
                        <select 
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className="border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#7367f0] focus:ring-4 focus:ring-[#7367f0]/15 transition-all text-gray-700 bg-gray-50/50 focus:bg-white" 
                            required
                        >
                            <option value="">Select a category</option>
                            {categories && categories.length > 0 ? (
                                categories.map((cat, index) => (
                                    <option key={index} value={cat.categoryName}>
                                        {cat.categoryName}
                                    </option>
                                ))
                            ) : (
                                <option value="" disabled>No categories available</option>
                            )}
                        </select>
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
                            {editIndex !== null ? 'Update Product' : 'Add Product'}
                        </button>
                    </div>
                </form>
            </div>

            {/* List */}
            <div id="productList" className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow duration-300">
                <div className="bg-gray-50/80 p-5 border-b border-gray-100 flex justify-between items-center">
                    <h3 className="text-lg font-bold text-gray-800">Inventory Products</h3>
                    <span className="px-3 py-1 bg-[#7367f0]/10 text-[#7367f0] rounded-full text-xs font-bold border border-[#7367f0]/20">
                        {products ? products.length : 0} Total
                    </span>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-widest border-b border-gray-100">
                                <th className="py-5 px-6 font-bold">Product Name</th>
                                <th className="py-5 px-6 font-bold">Poster</th>
                                <th className="py-5 px-6 font-bold">Price</th>
                                <th className="py-5 px-6 font-bold">Category</th>
                                <th className="py-5 px-6 font-bold text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {products && products.length > 0 ? (
                                products.map((product, index) => (
                                    <tr key={index} className="hover:bg-[#7367f0]/[0.02] group transition-colors duration-200">
                                        <td className="py-4 px-6 text-gray-800 font-bold">{product.name}</td>
                                        <td className="py-4 px-6">
                                            <div className="w-12 h-12 rounded-xl overflow-hidden border border-gray-200 bg-white flex items-center justify-center shadow-sm">
                                                <img 
                                                    src={product.poster} 
                                                    alt={product.name} 
                                                    className="w-full h-full object-cover" 
                                                    onError={(e) => { e.target.src = 'https://placehold.co/100x100?text=No+Image' }} 
                                                />
                                            </div>
                                        </td>
                                        <td className="py-4 px-6 text-gray-700 font-extrabold">${Number(product.price).toFixed(2)}</td>
                                        <td className="py-4 px-6">
                                            <span className="bg-[#7367f0]/10 text-[#7367f0] px-3 py-1.5 rounded-lg text-xs font-bold border border-[#7367f0]/20">
                                                {product.category || 'Uncategorized'}
                                            </span>
                                        </td>
                                        <td className="py-4 px-6 text-right">
                                            <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                                                <button 
                                                    type="button" 
                                                    onClick={() => handleEdit(index)}
                                                    className="p-2 text-gray-400 hover:text-[#7367f0] hover:bg-[#7367f0]/10 rounded-lg transition-all focus:outline-none" 
                                                    title="Edit"
                                                >
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                                    </svg>
                                                </button>
                                                <button 
                                                    type="button" 
                                                    onClick={() => handleDelete(index)}
                                                    className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all focus:outline-none" 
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
                                    <td colSpan="5" className="py-16 text-center">
                                        <div className="flex flex-col items-center justify-center gap-4">
                                            <div className="w-20 h-20 rounded-full bg-gray-50 flex items-center justify-center border border-gray-100 shadow-sm">
                                                <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"></path>
                                                </svg>
                                            </div>
                                            <div>
                                                <p className="text-gray-600 font-bold text-lg">No products found</p>
                                                <p className="text-gray-400 text-sm mt-1">Get started by adding your first product.</p>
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

export default Product