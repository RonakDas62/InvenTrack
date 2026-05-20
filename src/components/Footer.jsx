import React from 'react'

const Footer = () => {
    return (
        <footer className="bg-white border-t border-gray-200 py-10">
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
    )
}

export default Footer