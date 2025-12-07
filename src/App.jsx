import React, { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import OptionsList from './components/OptionsList';
import TradeEntryForm from './components/TradeEntryForm';
import TradeCloseModal from './components/TradeCloseModal';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './components/Login';

function AppContent() {
  const { user, token } = useAuth();
  const [positions, setPositions] = useState([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedTrade, setSelectedTrade] = useState(null);

  useEffect(() => {
    if (user && token) {
      fetchTrades();
    }
  }, [user, token]);

  const fetchTrades = async () => {
    try {
      const response = await fetch('http://localhost:3001/api/trades', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (response.ok) {
        const data = await response.json();
        const formattedData = data.map(trade => ({
          ...trade,
          id: trade.id,
          strike: parseFloat(trade.strike),
          entry: parseFloat(trade.entry_price),
          current: parseFloat(trade.close_price || trade.entry_price), // Use close price if available
          pl: calculatePL(trade),
          exp: new Date(trade.expiration_date).toLocaleDateString('en-US', { month: '2-digit', day: '2-digit' })
        }));
        setPositions(formattedData);
      }
    } catch (error) {
      console.error("Failed to fetch trades", error);
    }
  };

  const calculatePL = (trade) => {
    const entry = parseFloat(trade.entry_price);
    const current = parseFloat(trade.close_price || trade.entry_price);
    if (!entry) return 0;
    return ((current - entry) / entry) * 100;
  };

  const handleAddPosition = async (newPosition) => {
    try {
      const response = await fetch('http://localhost:3001/api/trades', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          ticker: newPosition.ticker,
          type: newPosition.type,
          strike: newPosition.strike,
          expiration_date: newPosition.expiry,
          entry_price: newPosition.entryPrice,
          entry_date: newPosition.entryDate,
          fees: newPosition.fees,
          commission: newPosition.commission,
          quantity: newPosition.quantity
        })
      });

      if (response.ok) {
        await fetchTrades();
        setIsFormOpen(false);
      }
    } catch (error) {
      console.error("Failed to add trade", error);
    }
  };

  const handleUpdateTrade = async (id, updateData) => {
    try {
      const response = await fetch(`http://localhost:3001/api/trades/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(updateData)
      });

      if (response.ok) {
        await fetchTrades();
        setSelectedTrade(null);
      }
    } catch (error) {
      console.error("Failed to update trade", error);
    }
  };

  if (!user) {
    return <Login />;
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white selection:bg-blue-500/30">
      {/* Navigation */}
      <nav className="border-b border-gray-800 bg-gray-950/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                OptionFlow
              </span>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-400">Hello, {user.username}</span>
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-gray-700 to-gray-600 border border-gray-500"></div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
          <p className="text-gray-400">Welcome back, here's your portfolio overview.</p>
        </header>


        <Dashboard />
        <OptionsList
          positions={positions}
          onAddPosition={() => setIsFormOpen(true)}
          onRowClick={setSelectedTrade}
        />

        {isFormOpen && (
          <TradeEntryForm
            onSubmit={handleAddPosition}
            onClose={() => setIsFormOpen(false)}
          />
        )}

        {selectedTrade && (
          <TradeCloseModal
            trade={selectedTrade}
            onUpdate={handleUpdateTrade}
            onClose={() => setSelectedTrade(null)}
          />
        )}
      </main>
    </div>
  );
}

// Main App Component wrapper for Context
const App = () => (
  <AuthProvider>
    <AppContent />
  </AuthProvider>
);

export default App;
