import React, { useState } from 'react';
import { Search } from 'lucide-react';

const FlightSearch = ({ onSearch, isLoading }) => {
    const [flightNumber, setFlightNumber] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (flightNumber.trim() && !isLoading) {
            onSearch(flightNumber.trim());
        }
    };

    return (
        <form onSubmit={handleSubmit} className="w-full max-w-md relative animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <div className="relative group">
                <input
                    type="text"
                    value={flightNumber}
                    onChange={(e) => setFlightNumber(e.target.value)}
                    placeholder="Enter Flight Number (e.g. AA123)"
                    disabled={isLoading}
                    className="w-full px-6 py-4 bg-white/5 backdrop-blur-xl border border-white/10 rounded-full text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all shadow-2xl text-lg disabled:opacity-50 disabled:cursor-not-allowed"
                />
                <button
                    type="submit"
                    disabled={isLoading || !flightNumber.trim()}
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white p-3 rounded-full transition-all shadow-lg shadow-blue-500/30 disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none"
                >
                    {isLoading ? (
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                        <Search size={20} />
                    )}
                </button>
            </div>
        </form>
    );
};

export default FlightSearch;
