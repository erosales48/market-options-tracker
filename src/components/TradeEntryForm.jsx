import React, { useState } from 'react';

const TradeEntryForm = ({ onSubmit, onClose }) => {
    const [formData, setFormData] = useState({
        type: 'CALL',
        ticker: '',
        quantity: '1',
        strike: '',
        expiry: '',
        entryDate: new Date().toISOString().split('T')[0],
        entryPrice: '',
        fees: '0.00',
        commission: '0.00'
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Basic validation could go here
        onSubmit({
            ...formData,
            id: Date.now(), // Simple ID generation
            commission: parseFloat(formData.commission),
            quantity: parseInt(formData.quantity) || 1,
            strike: parseFloat(formData.strike),
            entry: parseFloat(formData.entryPrice),
            current: parseFloat(formData.entryPrice), // Initially current = entry
            pl: 0,
            exp: new Date(formData.expiry).toLocaleDateString('en-US', { month: '2-digit', day: '2-digit' }) // Format for display
        });
    };

    return (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-gray-900 border border-gray-800 rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden">
                <div className="p-6 border-b border-gray-800 flex justify-between items-center bg-gray-950/50">
                    <h2 className="text-xl font-bold text-white">New Trade Entry</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Transaction Type */}
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">Type</label>
                            <div className="flex gap-4">
                                <label className={`flex-1 cursor-pointer border rounded-lg p-3 text-center transition-all ${formData.type === 'CALL' ? 'bg-green-500/20 border-green-500/50 text-green-400' : 'border-gray-700 text-gray-500 hover:border-gray-600'}`}>
                                    <input
                                        type="radio"
                                        name="type"
                                        value="CALL"
                                        checked={formData.type === 'CALL'}
                                        onChange={handleChange}
                                        className="hidden"
                                    />
                                    CALL
                                </label>
                                <label className={`flex-1 cursor-pointer border rounded-lg p-3 text-center transition-all ${formData.type === 'PUT' ? 'bg-red-500/20 border-red-500/50 text-red-400' : 'border-gray-700 text-gray-500 hover:border-gray-600'}`}>
                                    <input
                                        type="radio"
                                        name="type"
                                        value="PUT"
                                        checked={formData.type === 'PUT'}
                                        onChange={handleChange}
                                        className="hidden"
                                    />
                                    PUT
                                </label>
                            </div>
                        </div>

                        {/* Ticker Symbol */}
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">Ticker Symbol</label>
                            <input
                                type="text"
                                name="ticker"
                                value={formData.ticker}
                                onChange={(e) => handleChange({ target: { name: 'ticker', value: e.target.value.toUpperCase() } })}
                                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors placeholder-gray-600"
                                placeholder="e.g. SPY"
                                required
                            />
                        </div>

                        {/* Quantity */}
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">Contracts</label>
                            <input
                                type="number"
                                name="quantity"
                                value={formData.quantity}
                                onChange={handleChange}
                                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors placeholder-gray-600"
                                placeholder="1"
                                min="1"
                                required
                            />
                        </div>

                        {/* Strike Price */}
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">Strike Price</label>
                            <div className="relative">
                                <span className="absolute left-4 top-3 text-gray-500">$</span>
                                <input
                                    type="number"
                                    name="strike"
                                    value={formData.strike}
                                    onChange={handleChange}
                                    className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-8 pr-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors placeholder-gray-600"
                                    placeholder="0.00"
                                    step="0.5"
                                    required
                                />
                            </div>
                        </div>

                        {/* Expiration Date */}
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">Expiration Date</label>
                            <input
                                type="date"
                                name="expiry"
                                value={formData.expiry}
                                onChange={handleChange}
                                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors [color-scheme:dark]"
                                required
                            />
                        </div>

                        {/* Entry Price (Premium) */}
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">Premium (Entry Price)</label>
                            <div className="relative">
                                <span className="absolute left-4 top-3 text-gray-500">$</span>
                                <input
                                    type="number"
                                    name="entryPrice"
                                    value={formData.entryPrice}
                                    onChange={handleChange}
                                    className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-8 pr-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors placeholder-gray-600"
                                    placeholder="0.00"
                                    step="0.01"
                                    required
                                />
                            </div>
                        </div>

                        {/* Opening Date */}
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">Opening Date</label>
                            <input
                                type="date"
                                name="entryDate"
                                value={formData.entryDate}
                                onChange={handleChange}
                                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors [color-scheme:dark]"
                                required
                            />
                        </div>

                        {/* Fees */}
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">Fees</label>
                            <div className="relative">
                                <span className="absolute left-4 top-3 text-gray-500">$</span>
                                <input
                                    type="number"
                                    name="fees"
                                    value={formData.fees}
                                    onChange={handleChange}
                                    className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-8 pr-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors placeholder-gray-600"
                                    min="0"
                                    step="0.01"
                                />
                            </div>
                        </div>

                        {/* Commission */}
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">Commission</label>
                            <div className="relative">
                                <span className="absolute left-4 top-3 text-gray-500">$</span>
                                <input
                                    type="number"
                                    name="commission"
                                    value={formData.commission}
                                    onChange={handleChange}
                                    className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-8 pr-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors placeholder-gray-600"
                                    min="0"
                                    step="0.01"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="pt-4 flex gap-4 border-t border-gray-800 mt-6">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 px-4 py-3 rounded-lg border border-gray-700 text-gray-300 font-medium hover:bg-gray-800 transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="flex-1 px-4 py-3 rounded-lg bg-gradient-to-r from-blue-600 to-blue-500 text-white font-bold hover:from-blue-500 hover:to-blue-400 transition-all shadow-lg shadow-blue-500/20"
                        >
                            Add Position
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default TradeEntryForm;
