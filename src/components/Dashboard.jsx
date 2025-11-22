import React from 'react';

const Dashboard = () => {
    const stats = [
        { label: 'Total P/L', value: '+$1,240.50', change: '+12.5%', isPositive: true },
        { label: 'Open Positions', value: '4', change: '2 Active', isPositive: true },
        { label: 'Win Rate', value: '68%', change: 'Last 30 days', isPositive: true },
        { label: 'Capital at Risk', value: '$4,500.00', change: '15% of Portfolio', isPositive: false },
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
                <div key={index} className="bg-gray-900/50 backdrop-blur-xl border border-gray-800 p-6 rounded-2xl shadow-lg hover:border-gray-700 transition-all duration-300">
                    <h3 className="text-gray-400 text-sm font-medium mb-2">{stat.label}</h3>
                    <div className="flex items-end justify-between">
                        <span className="text-2xl font-bold text-white">{stat.value}</span>
                        <span className={`text-xs font-medium px-2 py-1 rounded-full ${stat.isPositive ? 'bg-green-500/10 text-green-400' : 'bg-blue-500/10 text-blue-400'}`}>
                            {stat.change}
                        </span>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default Dashboard;
