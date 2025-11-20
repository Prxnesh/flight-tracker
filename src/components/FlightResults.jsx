import React from 'react';
import { motion } from 'framer-motion';
import { Plane, QrCode, Wallet } from 'lucide-react';
import { getAirlineColor } from '../utils/colors';

const FlightResults = ({ flight }) => {
    if (!flight) return null;

    const { departure, arrival, flight_status, airline, flight: flightInfo } = flight;
    const themeColor = getAirlineColor(airline?.iata);

    // Helper to format status for display
    const getStatusColor = (status) => {
        const s = status?.toLowerCase();
        if (s === 'active' || s === 'landed') return 'text-[#1a1a1a] bg-[#a3e635] shadow-[0_0_20px_rgba(163,230,53,0.4)]';
        if (s === 'scheduled') return 'text-[#1a1a1a] bg-blue-400 shadow-[0_0_20px_rgba(96,165,250,0.4)]';
        if (s === 'cancelled') return 'text-white bg-red-500 shadow-[0_0_20px_rgba(239,68,68,0.4)]';
        return 'text-gray-900 bg-gray-400';
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="w-full max-w-4xl mt-12 px-4"
        >
            <div className="flex flex-col md:flex-row bg-[#1e1e1e] rounded-[2.5rem] overflow-hidden shadow-2xl border border-white/5 relative min-h-[400px]">

                {/* Dynamic Gradient Background - Enhanced Visibility */}
                <div
                    className="absolute inset-0 pointer-events-none mix-blend-soft-light"
                    style={{
                        background: `
                            radial-gradient(circle at 0% 0%, ${themeColor} 0%, transparent 60%), 
                            radial-gradient(circle at 100% 100%, ${themeColor} 0%, transparent 60%)
                        `,
                        opacity: 0.4
                    }}
                />
                <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                        background: `linear-gradient(135deg, ${themeColor}20 0%, transparent 40%, ${themeColor}20 100%)`
                    }}
                />

                {/* Left Section - Flight Info */}
                <div className="flex-[2] p-8 md:p-12 relative flex flex-col justify-between z-10">
                    {/* Header: Logo & Airline Name */}
                    <div className="flex items-center gap-6 mb-8">
                        {airline?.iata ? (
                            <img
                                src={`https://pics.avs.io/200/200/${airline.iata}.png`}
                                alt={airline.name}
                                className="w-16 h-16 object-contain mix-blend-screen opacity-90"
                                onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'block' }}
                            />
                        ) : (
                            <Plane size={32} className="text-white/80 transform -rotate-45" />
                        )}
                        <h2 className="text-3xl font-bold tracking-tight text-white">{airline?.name}</h2>
                    </div>

                    {/* Main Flight Details */}
                    <div className="flex flex-col gap-1 mb-12">
                        <span className="text-gray-400 text-xs font-medium tracking-widest uppercase">Flight No.</span>
                        <h1 className="text-8xl font-extrabold text-white tracking-tighter leading-none">
                            {flightInfo?.iata}
                        </h1>
                    </div>

                    {/* Route Visualization */}
                    <div className="flex items-center justify-between gap-8 mb-12">
                        <div>
                            <div className="text-6xl font-bold text-white mb-2">{departure?.iata}</div>
                            <div className="text-gray-400 text-sm font-medium max-w-[150px] truncate">{departure?.airport}</div>
                        </div>

                        <div className="flex-1 flex items-center justify-center mx-4 opacity-50">
                            <div className="h-[1px] bg-gradient-to-r from-transparent via-white to-transparent w-full relative flex items-center">
                                <Plane size={24} className="text-white absolute left-1/2 -translate-x-1/2 transform rotate-90" />
                            </div>
                        </div>

                        <div className="text-right">
                            <div className="text-6xl font-bold text-white mb-2">{arrival?.iata}</div>
                            <div className="text-gray-400 text-sm font-medium max-w-[150px] truncate ml-auto">{arrival?.airport}</div>
                        </div>
                    </div>

                    {/* Footer Labels - ENLARGED TIMES */}
                    <div className="flex justify-between text-gray-500 text-sm font-medium tracking-wide mt-auto pt-8 border-t border-white/5">
                        <div className="w-1/2">
                            <span className="block text-xs text-gray-600 uppercase mb-2">Departs</span>
                            <span className="text-4xl md:text-5xl font-black text-white tracking-tight">
                                {new Date(departure?.scheduled).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                        </div>
                        <div className="w-1/2 text-right">
                            <span className="block text-xs text-gray-600 uppercase mb-2">Arrives</span>
                            <span className="text-4xl md:text-5xl font-black text-white tracking-tight">
                                {new Date(arrival?.scheduled).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Divider (Perforated Line) */}
                <div className="relative w-full md:w-0 border-t-4 md:border-t-0 md:border-l-4 border-dotted border-[#0f172a]/80 my-0 bg-[#1e1e1e] z-10">
                    <div className="absolute -left-4 -top-4 md:-top-4 md:-left-4 w-8 h-8 bg-[#0f172a] rounded-full z-20"></div>
                    <div className="absolute -right-4 -top-4 md:-bottom-4 md:-left-4 w-8 h-8 bg-[#0f172a] rounded-full z-20"></div>
                </div>

                {/* Right Section - Status & Details */}
                <div className="md:w-96 bg-[#222] p-8 md:p-12 flex flex-col relative z-10">
                    {/* Status Box */}
                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        className={`py-4 px-8 rounded-2xl text-center font-bold text-xl uppercase tracking-widest mb-12 ${getStatusColor(flight_status)}`}
                    >
                        {flight_status}
                    </motion.div>

                    {/* Gate & Seat Info Grid */}
                    <div className="grid grid-cols-2 gap-y-10 gap-x-4 mb-auto">
                        <div>
                            <div className="text-gray-500 text-xs font-bold tracking-widest uppercase mb-2">Gate</div>
                            <div className="text-5xl font-bold text-white">{departure?.gate || '-'}</div>
                        </div>
                        <div>
                            <div className="text-gray-500 text-xs font-bold tracking-widest uppercase mb-2">Term</div>
                            <div className="text-5xl font-bold text-white">{departure?.terminal || '-'}</div>
                        </div>
                        <div className="col-span-2">
                            <div className="text-gray-500 text-xs font-bold tracking-widest uppercase mb-2">Date</div>
                            <div className="text-2xl font-medium text-white">{new Date(departure?.scheduled).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}</div>
                        </div>
                    </div>

                    {/* Apple Wallet / QR Code Area */}
                    <div className="mt-8 pt-8 border-t border-white/10 flex flex-col items-center gap-4">
                        <div className="bg-white p-4 rounded-2xl shadow-lg">
                            <QrCode size={100} className="text-black" />
                        </div>
                        <button className="flex items-center gap-2 bg-black text-white px-6 py-3 rounded-xl font-medium text-sm hover:bg-gray-900 transition-colors border border-white/10 shadow-xl">
                            <Wallet size={18} />
                            Add to Apple Wallet
                        </button>
                    </div>
                </div>

            </div>
        </motion.div>
    );
};

export default FlightResults;
