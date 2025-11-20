import React from 'react';
import { motion } from 'framer-motion';
import { Clock, ArrowRight } from 'lucide-react';

const FlightHistory = ({ history, onSelectFlight }) => {
    if (!history || history.length === 0) return null;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="w-full max-w-4xl mt-8 px-4"
        >
            <div className="flex items-center gap-2 text-gray-400 mb-4 text-sm font-medium uppercase tracking-widest">
                <Clock size={14} />
                <span>Recent Searches</span>
            </div>

            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
                {history.map((flight, index) => (
                    <motion.button
                        key={`${flight.iata}-${index}`}
                        whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.1)' }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onSelectFlight(flight.iata)}
                        className="flex-shrink-0 bg-white/5 border border-white/10 rounded-xl p-4 min-w-[160px] text-left group transition-colors"
                    >
                        <div className="text-2xl font-bold text-white mb-1 group-hover:text-blue-400 transition-colors">
                            {flight.iata}
                        </div>
                        <div className="flex items-center gap-2 text-xs text-gray-500 font-medium">
                            <span>{flight.dep}</span>
                            <ArrowRight size={10} />
                            <span>{flight.arr}</span>
                        </div>
                    </motion.button>
                ))}
            </div>
        </motion.div>
    );
};

export default FlightHistory;
