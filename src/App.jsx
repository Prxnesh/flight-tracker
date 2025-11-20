import React, { useState, useEffect } from 'react';
import FlightSearch from './components/FlightSearch';
import FlightResults from './components/FlightResults';
import FlightHistory from './components/FlightHistory';
import { fetchFlightData } from './services/api';
import { Plane, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
    const [flightData, setFlightData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [history, setHistory] = useState([]);

    // Load history from localStorage on mount
    useEffect(() => {
        const savedHistory = localStorage.getItem('flightHistory');
        if (savedHistory) {
            setHistory(JSON.parse(savedHistory));
        }
    }, []);

    const handleSearch = async (flightNumber) => {
        setLoading(true);
        setError(null);
        setFlightData(null);

        try {
            const data = await fetchFlightData(flightNumber);
            if (data) {
                setFlightData(data);
                addToHistory(data);
            } else {
                setError('Flight not found. Please check the flight number.');
            }
        } catch (err) {
            setError('Failed to fetch flight data. Please try again later.');
        } finally {
            setLoading(false);
        }
    };

    const addToHistory = (flight) => {
        const newEntry = {
            iata: flight.flight.iata,
            dep: flight.departure.iata,
            arr: flight.arrival.iata,
            date: new Date().toISOString()
        };

        setHistory(prev => {
            // Avoid duplicates
            const filtered = prev.filter(h => h.iata !== newEntry.iata);
            const updated = [newEntry, ...filtered].slice(0, 10); // Keep last 10
            localStorage.setItem('flightHistory', JSON.stringify(updated));
            return updated;
        });
    };

    return (
        <div className="min-h-screen bg-[#0f172a] flex flex-col items-center py-12 md:py-20 relative overflow-x-hidden">

            {/* Background Elements */}
            <div className="fixed inset-0 z-0 pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/20 rounded-full blur-[120px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/20 rounded-full blur-[120px]" />
            </div>

            <div className="z-10 w-full max-w-4xl flex flex-col items-center px-4">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-12"
                >
                    <div className="flex items-center justify-center gap-3 mb-4">
                        <div className="p-3 bg-blue-500/10 rounded-2xl border border-blue-500/20 backdrop-blur-sm">
                            <Plane className="text-blue-400 w-8 h-8" />
                        </div>
                    </div>
                    <h1 className="text-5xl md:text-6xl font-black text-white tracking-tighter mb-4">
                        Flight<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Tracker</span>
                    </h1>
                    <p className="text-gray-400 text-lg font-medium max-w-md mx-auto leading-relaxed">
                        Real-time global flight tracking with premium precision.
                    </p>
                </motion.div>

                {/* Search Component */}
                <FlightSearch onSearch={handleSearch} isLoading={loading} />

                {/* History Component */}
                <FlightHistory history={history} onSelectFlight={handleSearch} />

                {/* Error Message */}
                <AnimatePresence>
                    {error && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="mt-8 p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-3 text-red-400"
                        >
                            <AlertCircle size={20} />
                            <span className="font-medium">{error}</span>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Results Component */}
                <AnimatePresence mode="wait">
                    {flightData && (
                        <FlightResults key={flightData.flight.iata} flight={flightData} />
                    )}
                </AnimatePresence>

            </div>
        </div>
    );
}

export default App;
