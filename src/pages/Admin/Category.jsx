import React, { useState } from 'react'

const Category = ({ categories = [], setCategories }) => {
    const [editIndex, setEditIndex] = useState(null);
    const [categoryName, setCategoryName] = useState('');

    const handleEdit = (index) => {
        const cat = categories[index];
        setEditIndex(index);
        setCategoryName(cat.categoryName || '');
    };

    const handleDelete = (index) => {
        if (window.confirm('Are you sure you want to delete this category? All products using it might lose their classification.')) {
            setCategories(categories.filter((_, i) => i !== index));
            if (editIndex === index) {
                cancelEdit();
            }
        }
    };

    const cancelEdit = () => {
        setEditIndex(null);
        setCategoryName('');
    };

    function handleSubmit(e) {
        e.preventDefault();
        const data = {
            categoryName
        };

        if (editIndex !== null) {
            const updated = [...categories];
            updated[editIndex] = data;
            setCategories(updated);
            setEditIndex(null);
        } else {
            setCategories([...categories, data]);
        }

        // Reset state
        setCategoryName('');
    }

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            {/* Header */}
            <div id="categoryHeader" className="flex justify-between items-center bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <div>
                    <h2 className="text-2xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-[#7367f0] to-[#ce9ffc]">Category Management</h2>
                    <p className="text-sm text-gray-500 mt-1 font-medium">Add, track, and manage your inventory categories with ease.</p>
                </div>
            </div>

            {/* Form */}
            <div id="categoryForm" className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300">
                <div className="flex items-center gap-3 mb-6 border-b border-gray-100 pb-4">
                    <div className="p-2.5 bg-[#7367f0]/10 rounded-xl">
                        <svg className="w-5 h-5 text-[#7367f0]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"></path>
                        </svg>
                    </div>
                    <h3 className="text-xl font-bold text-gray-800">
                        {editIndex !== null ? 'Edit Category' : 'Add New Category'}
                    </h3>
                </div>
                
                <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4 items-end">
                    <label className="flex flex-col gap-2 group flex-1 w-full">
                        <span className="text-sm font-semibold text-gray-600 group-focus-within:text-[#7367f0] transition-colors">Category Name</span>
                        <input 
                            type="text" 
                            value={categoryName}
                            onChange={(e) => setCategoryName(e.target.value)}
                            className="border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#7367f0] focus:ring-4 focus:ring-[#7367f0]/15 transition-all text-gray-700 bg-gray-50/50 focus:bg-white w-full" 
                            placeholder="e.g. Electronics" 
                            required 
                        />
                    </label>
                    
                    <div className="flex gap-2">
                        {editIndex !== null && (
                            <button 
                                type="button" 
                                onClick={cancelEdit}
                                className="border border-gray-300 text-gray-600 px-6 py-3 rounded-xl font-bold hover:bg-gray-50 transition-all duration-300 h-[52px]"
                            >
                                Cancel
                            </button>
                        )}
                        <button 
                            type="submit" 
                            className="bg-gradient-to-r from-[#7367f0] to-[#9e95f5] text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-[#7367f0]/25 hover:shadow-[#7367f0]/40 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 flex items-center gap-2 h-[52px]"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path>
                            </svg>
                            {editIndex !== null ? 'Update Category' : 'Add Category'}
                        </button>
                    </div>
                </form>
            </div>

            {/* List */}
            <div id="categoryList" className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow duration-300">
                <div className="bg-gray-50/80 p-5 border-b border-gray-100 flex justify-between items-center">
                    <h3 className="text-lg font-bold text-gray-800">All Categories</h3>
                    <span className="px-3 py-1 bg-[#7367f0]/10 text-[#7367f0] rounded-full text-xs font-bold border border-[#7367f0]/20">
                        {categories ? categories.length : 0} Total
                    </span>
                </div>
                
                <div className="p-6">
                    {categories && categories.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                            {categories.map((cat, index) => (
                                <div key={index} className="flex items-center justify-between p-4 rounded-xl border border-gray-100 bg-gray-50 hover:bg-white hover:border-[#7367f0]/30 hover:shadow-sm transition-all duration-300 group">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center text-gray-600 font-bold uppercase shadow-sm border border-gray-200 group-hover:from-[#7367f0]/10 group-hover:to-[#7367f0]/20 group-hover:text-[#7367f0] group-hover:border-[#7367f0]/30 transition-all">
                                            {cat.categoryName ? cat.categoryName.charAt(0) : '?'}
                                        </div>
                                        <p className="font-semibold text-gray-700 group-hover:text-[#7367f0] transition-colors">{cat.categoryName}</p>
                                    </div>
                                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                                        <button 
                                            type="button" 
                                            onClick={() => handleEdit(index)}
                                            className="text-gray-400 hover:text-[#7367f0] p-1.5 rounded-md hover:bg-blue-50 transition-all" 
                                            title="Edit"
                                        >
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                                            </svg>
                                        </button>
                                        <button 
                                            type="button" 
                                            onClick={() => handleDelete(index)}
                                            className="text-gray-400 hover:text-red-500 p-1.5 rounded-md hover:bg-red-50 transition-all" 
                                            title="Delete"
                                        >
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="py-12 flex flex-col items-center justify-center gap-4 text-center">
                            <div className="w-20 h-20 rounded-full bg-gray-50 flex items-center justify-center border border-gray-100 shadow-sm">
                                <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"></path></svg>
                            </div>
                            <div>
                                <p className="text-gray-600 font-bold text-lg">No categories found</p>
                                <p className="text-gray-400 text-sm mt-1">Add your first category above.</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default Category