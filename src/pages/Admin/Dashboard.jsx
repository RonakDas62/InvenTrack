import React from 'react'
import { LineChart, XAxis, YAxis, CartesianGrid, Tooltip, Legend, Line, ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell } from "recharts";

const Dashboard = ({ products = [], orders = [], categories = [] }) => {
    // Calculate total sales from actual products added (sum of prices)
    const totalSales = products.reduce((acc, curr) => acc + (Number(curr.price) || 0), 0);

    // Calculate total sales from actual orders (quantity * product price)
    const totalOrderRevenue = orders.reduce((acc, order) => {
        const product = products.find(p => p.name === order.productName);
        const price = product ? Number(product.price) : 0;
        return acc + (price * (Number(order.quantity) || 0));
    }, 0);

    // Dynamic Chart Data: Map actual orders to chart values
    // If no orders exist, show fallback mock data
    const hasActualData = orders.length > 0;
    
    const chartData = hasActualData 
        ? orders.map((order, idx) => {
            const product = products.find(p => p.name === order.productName);
            const price = product ? Number(product.price) : 50; // fallback price
            return {
                name: order.orderDate || `Order ${idx + 1}`,
                revenue: price * (Number(order.quantity) || 1),
                orders: Number(order.quantity) || 1
            };
          })
        : [
            { name: 'Mon', revenue: 240, orders: 2 },
            { name: 'Tue', revenue: 300, orders: 3 },
            { name: 'Wed', revenue: 800, orders: 8 },
            { name: 'Thu', revenue: 278, orders: 4 },
            { name: 'Fri', revenue: 589, orders: 6 },
            { name: 'Sat', revenue: 439, orders: 5 },
            { name: 'Sun', revenue: 649, orders: 7 },
          ];

    // Dynamic Product Sales Share (Pie Chart)
    const getPieChartData = () => {
        if (!orders || orders.length === 0) {
            // Fallback demo values if no orders added yet
            return [
                { name: 'Demo Product A', value: 35 },
                { name: 'Demo Product B', value: 25 },
                { name: 'Demo Product C', value: 20 },
                { name: 'Demo Product D', value: 20 },
            ];
        }
        
        const distribution = {};
        orders.forEach(order => {
            const prodName = order.productName || 'Other Product';
            const qty = Number(order.quantity) || 1;
            distribution[prodName] = (distribution[prodName] || 0) + qty;
        });

        return Object.entries(distribution).map(([name, value]) => ({ name, value }));
    };

    const pieData = getPieChartData();
    const COLORS = ['#7367f0', '#28c76f', '#ff9f43', '#ea5455', '#00cfe8', '#ce9ffc'];

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            {/* Header */}
            <div id="adminDashboardHeader" className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h2 className="text-2xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-[#7367f0] to-[#ce9ffc]">Dashboard Overview</h2>
                    <p className="text-sm text-gray-500 mt-1 font-medium font-sans">Real-time statistics and summaries of your store's inventory, orders, and categories.</p>
                </div>
                {!hasActualData && (
                    <span className="px-3 py-1 bg-amber-50 text-amber-600 rounded-full text-xs font-bold border border-amber-100 animate-pulse self-start sm:self-auto">
                        Showing Demo Data (Add products & orders to view real charts)
                    </span>
                )}
            </div>

            {/* Metrics Grid */}
            <div id="adminDashboardMetrics" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Total Revenue (from actual orders) */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 group hover:-translate-y-1">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm font-semibold text-gray-500 mb-1">Order Revenue</p>
                            <h3 className="text-3xl font-bold text-gray-800">${totalOrderRevenue.toFixed(2)}</h3>
                        </div>
                        <div className="p-3 bg-green-50 text-green-500 rounded-xl group-hover:bg-green-500 group-hover:text-white transition-colors duration-300">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                            </svg>
                        </div>
                    </div>
                </div>

                {/* Total Orders */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 group hover:-translate-y-1">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm font-semibold text-gray-500 mb-1">Total Orders</p>
                            <h3 className="text-3xl font-bold text-gray-800">{orders.length}</h3>
                        </div>
                        <div className="p-3 bg-[#7367f0]/10 text-[#7367f0] rounded-xl group-hover:bg-[#7367f0] group-hover:text-white transition-colors duration-300">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
                            </svg>
                        </div>
                    </div>
                </div>

                {/* Total Products */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 group hover:-translate-y-1">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm font-semibold text-gray-500 mb-1">Total Products</p>
                            <h3 className="text-3xl font-bold text-gray-800">{products.length}</h3>
                        </div>
                        <div className="p-3 bg-blue-50 text-blue-500 rounded-xl group-hover:bg-blue-500 group-hover:text-white transition-colors duration-300">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path>
                            </svg>
                        </div>
                    </div>
                </div>

                {/* Total Categories */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 group hover:-translate-y-1">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm font-semibold text-gray-500 mb-1">Total Categories</p>
                            <h3 className="text-3xl font-bold text-gray-800">{categories.length}</h3>
                        </div>
                        <div className="p-3 bg-orange-50 text-orange-500 rounded-xl group-hover:bg-orange-500 group-hover:text-white transition-colors duration-300">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"></path>
                            </svg>
                        </div>
                    </div>
                </div>
            </div>
            
            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Revenue Graph */}
                <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-lg font-bold text-gray-800">Revenue Analysis</h3>
                        <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-lg text-xs font-semibold">
                            {hasActualData ? 'Based on Orders' : 'Weekly Demo Trend'}
                        </span>
                    </div>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#7367f0" stopOpacity={0.3}/>
                                        <stop offset="95%" stopColor="#7367f0" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} />
                                <Tooltip 
                                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)' }}
                                />
                                <Area type="monotone" dataKey="revenue" name="Revenue ($)" stroke="#7367f0" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Round Sales Distribution (Pie Chart) */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300 flex flex-col justify-between">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-lg font-bold text-gray-800">Sales Distribution (Gol Graph)</h3>
                        <span className="text-xs font-semibold text-gray-400">By Product Units</span>
                    </div>
                    <div className="h-[220px] w-full flex items-center justify-center">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={pieData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={55}
                                    outerRadius={75}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {pieData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip 
                                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    
                    {/* Beautiful custom legend */}
                    <div className="grid grid-cols-2 gap-2 mt-4 text-xs font-semibold text-gray-600 max-h-[100px] overflow-y-auto pt-2 border-t border-gray-50">
                        {pieData.map((entry, index) => (
                            <div key={index} className="flex items-center gap-2">
                                <span className="w-3 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: COLORS[index % COLORS.length] }}></span>
                                <span className="truncate">{entry.name} ({entry.value})</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Added Data Sections (Dynamic Lists) */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Recent Orders List */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300">
                    <div className="flex justify-between items-center mb-6 pb-4 border-b border-gray-50">
                        <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                            <span className="p-1.5 bg-[#7367f0]/10 rounded-lg text-[#7367f0]">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"></path></svg>
                            </span>
                            Live Orders ({orders.length})
                        </h3>
                        <span className="text-xs font-semibold text-gray-400">Actual Order Data</span>
                    </div>

                    <div className="overflow-x-auto max-h-[300px] overflow-y-auto">
                        {orders && orders.length > 0 ? (
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="text-gray-400 text-xs uppercase tracking-wider border-b border-gray-100 pb-2">
                                        <th className="pb-3 font-semibold">Order</th>
                                        <th className="pb-3 font-semibold">Customer</th>
                                        <th className="pb-3 font-semibold">Qty</th>
                                        <th className="pb-3 font-semibold text-right">Date</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-50 text-sm">
                                    {orders.map((order, index) => (
                                        <tr key={index} className="hover:bg-gray-50/50 transition-colors">
                                            <td className="py-3 font-semibold text-gray-800">{order.orderName}</td>
                                            <td className="py-3 text-gray-600">{order.customerName}</td>
                                            <td className="py-3">
                                                <span className="px-2 py-0.5 bg-[#7367f0]/10 text-[#7367f0] rounded text-xs font-bold">
                                                    {order.quantity}
                                                </span>
                                            </td>
                                            <td className="py-3 text-right text-gray-500 text-xs">{order.orderDate}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        ) : (
                            <div className="py-12 text-center text-gray-400">
                                <svg className="w-12 h-12 mx-auto mb-2 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path></svg>
                                <p className="font-semibold text-gray-500">No orders added yet</p>
                                <p className="text-xs text-gray-400 mt-1">Add orders to populate this list dynamically.</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Product Inventory summary */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300">
                    <div className="flex justify-between items-center mb-6 pb-4 border-b border-gray-50">
                        <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                            <span className="p-1.5 bg-blue-50 rounded-lg text-blue-500">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path></svg>
                            </span>
                            Inventory Summary ({products.length})
                        </h3>
                        <span className="text-xs font-semibold text-gray-400">Actual Product Data</span>
                    </div>

                    <div className="overflow-x-auto max-h-[300px] overflow-y-auto">
                        {products && products.length > 0 ? (
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="text-gray-400 text-xs uppercase tracking-wider border-b border-gray-100 pb-2">
                                        <th className="pb-3 font-semibold">Product</th>
                                        <th className="pb-3 font-semibold">Category</th>
                                        <th className="pb-3 font-semibold text-right">Price</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-50 text-sm">
                                    {products.map((product, index) => (
                                        <tr key={index} className="hover:bg-gray-50/50 transition-colors">
                                            <td className="py-3 font-semibold text-gray-800">{product.name}</td>
                                            <td className="py-3">
                                                <span className="px-2 py-0.5 bg-blue-50 text-blue-600 rounded text-xs font-bold">
                                                    {product.category || 'Uncategorized'}
                                                </span>
                                            </td>
                                            <td className="py-3 text-right font-bold text-gray-700">${Number(product.price).toFixed(2)}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        ) : (
                            <div className="py-12 text-center text-gray-400">
                                <svg className="w-12 h-12 mx-auto mb-2 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path></svg>
                                <p className="font-semibold text-gray-500">No products added yet</p>
                                <p className="text-xs text-gray-400 mt-1">Add products to populate this list dynamically.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Promotional Banner */}
            <div className="bg-gradient-to-r from-[#7367f0]/10 to-[#ce9ffc]/10 rounded-2xl p-6 border border-[#7367f0]/20 flex flex-col md:flex-row gap-4 justify-between items-center">
                <div>
                    <h4 className="font-bold text-gray-800">Ready to grow your store?</h4>
                    <p className="text-sm text-gray-600 mt-1 font-medium">Navigate to the Products or Orders tab to start adding new data to your store.</p>
                </div>
            </div>
        </div>
    )
}

export default Dashboard