import React, { useState } from 'react';

const TradeCloseModal = ({ trade, onClose, onUpdate }) => {
    const [formData, setFormData] = useState({
        closePrice: trade.close_price || '',
        closeDate: trade.close_date ? trade.close_date.split('T')[0] : new Date().toISOString().split('T')[0],
        additionalFees: '',
        additionalCommission: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onUpdate(trade.id, {
            close_price: parseFloat(formData.closePrice),
            close_date: formData.closeDate,
            additional_fees: parseFloat(formData.additionalFees) || 0,
            additional_commission: parseFloat(formData.additionalCommission) || 0
        });
    };

    return (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-gray-900 border border-gray-800 rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden">
                <div className="p-6 border-b border-gray-800 flex justify-between items-center bg-gray-950/50">
                    <h2 className="text-xl font-bold text-white">Update / Close Position</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                <div className="p-6 bg-gray-800/30 border-b border-gray-800">
                    <div className="flex justify-between items-center text-sm">
                        <div className="text-gray-400">Position: <span className="text-white font-bold">{trade.ticker} {trade.type} ${trade.strike}</span></div>
                        <div className="text-gray-400">Open Date: <span className="text-white">{trade.entry_date ? new Date(trade.entry_date).toLocaleDateString() : 'N/A'}</span></div>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">Closing Price</label>
                        <div className="relative">
                            <span className="absolute left-4 top-3 text-gray-500">$</span>
                            <input
                                type="number"
                                name="closePrice"
                                value={formData.closePrice}
                                onChange={handleChange}
                                className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-8 pr-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors placeholder-gray-600"
                                placeholder="0.00"
                                step="0.01"
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">Closing Date</label>
                        <input
                            type="date"
                            name="closeDate"
                            value={formData.closeDate}
                            onChange={handleChange}
                            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors [color-scheme:dark]"
                            required
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">Add Fees</label>
                            <div className="relative">
                                <span className="absolute left-4 top-3 text-gray-500">$</span>
                                <input
                                    type="number"
                                    name="additionalFees"
                                    value={formData.additionalFees}
                                    onChange={handleChange}
                                    className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-8 pr-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors placeholder-gray-600"
                                    placeholder="0.00"
                                    min="0"
                                    step="0.01"
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">Add Comm.</label>
                            <div className="relative">
                                <span className="absolute left-4 top-3 text-gray-500">$</span>
                                <input
                                    type="number"
                                    name="additionalCommission"
                                    value={formData.additionalCommission}
                                    onChange={handleChange}
                                    className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-8 pr-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors placeholder-gray-600"
                                    placeholder="0.00"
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
                            className="flex-1 px-4 py-3 rounded-lg bg-gradient-to-r from-red-600 to-red-500 text-white font-bold hover:from-red-500 hover:to-red-400 transition-all shadow-lg shadow-red-500/20"
                        >
                            Close Position
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default TradeCloseModal;
