import React, { useState } from 'react';
import FlightSearch from './components/FlightSearch';
import FlightResults from './components/FlightResults';
import { fetchFlightData } from './services/api';
import { Plane } from 'lucide-react';

function App() {
    const [flightData, setFlightData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleSearch = async (flightNumber) => {
        setLoading(true);
        setError(null);
        setFlightData(null);
        try {
            const data = await fetchFlightData(flightNumber);
            if (data) {
                setFlightData(data);
            } else {
                setError('Flight not found. Please check the flight number.');
            }
        } catch (err) {
            setError('Failed to fetch flight data. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#0f172a] text-white font-sans selection:bg-blue-500 selection:text-white overflow-x-hidden">
            {/* Background Effects */}
            <div className="fixed inset-0 z-0 pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-500/20 rounded-full blur-[120px]"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/20 rounded-full blur-[120px]"></div>
                <div className="absolute top-[20%] left-[20%] w-[60%] h-[60%] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
            </div>

            <div className="relative z-10 container mx-auto px-4 py-16 flex flex-col items-center min-h-screen">
                <header className="mb-16 text-center animate-fade-in-down">
                    <div className="flex items-center justify-center gap-3 mb-4">
                        <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-3 rounded-2xl shadow-lg shadow-blue-500/20">
                            <Plane size={32} className="text-white" />
                        </div>
                    </div>
                    <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-100 to-blue-200 mb-4">
                        Flight Tracker
                    </h1>
                    <p className="text-blue-200/60 text-lg max-w-md mx-auto">
                        Real-time global flight tracking with precision and style.
                    </p>
                </header>

                <main className="w-full flex flex-col items-center gap-8">
                    <FlightSearch onSearch={handleSearch} />

                    {loading && (
                        <div className="mt-12 flex flex-col items-center gap-4 animate-pulse">
                            <div className="w-12 h-12 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin"></div>
                            <p className="text-blue-200/50 text-sm tracking-widest uppercase">Locating Flight...</p>
                        </div>
                    )}

                    {error && (
                        <div className="mt-8 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-200 animate-fade-in">
                            {error}
                        </div>
                    )}

                    {flightData && <FlightResults flight={flightData} />}
                </main>

                <footer className="mt-auto pt-16 text-blue-200/20 text-sm">
                    <p>&copy; 2025 Flight Tracker. Powered by Aviation Stack.</p>
                </footer>
            </div>
        </div>
    );
}

export default App;
