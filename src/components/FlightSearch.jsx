import React, { useState } from 'react';
import { Search } from 'lucide-react';

const FlightSearch = ({ onSearch }) => {
    const [flightNumber, setFlightNumber] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (flightNumber.trim()) {
            onSearch(flightNumber.trim());
        }
    };

    return (
        <form onSubmit={handleSubmit} className="w-full max-w-md relative">
            <div className="relative group">
                <input
                    type="text"
                    value={flightNumber}
                    onChange={(e) => setFlightNumber(e.target.value)}
                    placeholder="Enter Flight Number (e.g. AA123)"
                    className="w-full px-6 py-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all shadow-lg text-lg"
                />
                <button
                    type="submit"
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-blue-600 hover:bg-blue-500 text-white p-3 rounded-full transition-all shadow-md group-hover:shadow-blue-500/50"
                >
                    <Search size={20} />
                </button>
            </div>
        </form>
    );
};

export default FlightSearch;
