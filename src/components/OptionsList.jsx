import React from 'react';

const OptionsList = () => {
    const positions = [
        { id: 1, ticker: 'SPY', type: 'CALL', strike: 480, exp: '12/15', entry: 2.45, current: 3.10, pl: 26.5 },
        { id: 2, ticker: 'TSLA', type: 'PUT', strike: 220, exp: '12/22', entry: 5.20, current: 4.80, pl: -7.7 },
        { id: 3, ticker: 'NVDA', type: 'CALL', strike: 500, exp: '01/19', entry: 12.50, current: 14.20, pl: 13.6 },
        { id: 4, ticker: 'AAPL', type: 'CALL', strike: 195, exp: '12/29', entry: 1.15, current: 1.45, pl: 26.1 },
    ];

    return (
        <div className="bg-gray-900/50 backdrop-blur-xl border border-gray-800 rounded-2xl overflow-hidden shadow-xl">
            <div className="p-6 border-b border-gray-800 flex justify-between items-center">
                <h2 className="text-xl font-bold text-white">Active Positions</h2>
                <button className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-lg shadow-blue-500/20">
                    + New Position
                </button>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left text-gray-400">
                    <thead className="bg-gray-950/50 text-xs uppercase font-medium text-gray-500">
                        <tr>
                            <th className="px-6 py-4">Ticker</th>
                            <th className="px-6 py-4">Type</th>
                            <th className="px-6 py-4">Strike</th>
                            <th className="px-6 py-4">Exp</th>
                            <th className="px-6 py-4 text-right">Entry</th>
                            <th className="px-6 py-4 text-right">Current</th>
                            <th className="px-6 py-4 text-right">P/L (%)</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-800">
                        {positions.map((pos) => (
                            <tr key={pos.id} className="hover:bg-gray-800/30 transition-colors group">
                                <td className="px-6 py-4 font-bold text-white group-hover:text-blue-400 transition-colors">{pos.ticker}</td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 rounded text-xs font-bold ${pos.type === 'CALL' ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'}`}>
                                        {pos.type}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-gray-300">${pos.strike}</td>
                                <td className="px-6 py-4 text-gray-300">{pos.exp}</td>
                                <td className="px-6 py-4 text-right font-mono">${pos.entry.toFixed(2)}</td>
                                <td className="px-6 py-4 text-right font-mono text-white">${pos.current.toFixed(2)}</td>
                                <td className={`px-6 py-4 text-right font-mono font-bold ${pos.pl >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                                    {pos.pl >= 0 ? '+' : ''}{pos.pl.toFixed(1)}%
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default OptionsList;
