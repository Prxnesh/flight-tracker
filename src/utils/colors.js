// Airline Brand Colors Mapping
// Common major airlines mapped to their primary brand color
export const airlineColors = {
    'AA': '#0078D0', // American Airlines (Blue)
    'DL': '#E31837', // Delta (Red)
    'UA': '#005DAA', // United (Blue)
    'BA': '#002E5D', // British Airways (Navy)
    'LH': '#FFB81C', // Lufthansa (Yellow/Blue - using Yellow for contrast or Blue #05164d) -> Let's go with a deep blue #05164d
    'AF': '#002157', // Air France (Navy)
    'EK': '#D71921', // Emirates (Red)
    'QR': '#5C0632', // Qatar Airways (Burgundy)
    'SQ': '#FDB913', // Singapore Airlines (Gold/Orange)
    'CX': '#006564', // Cathay Pacific (Teal)
    'VS': '#C8102E', // Virgin Atlantic (Red)
    'WN': '#F9A602', // Southwest (Yellow/Blue)
    'B6': '#0033A0', // JetBlue (Blue)
    'AS': '#01426A', // Alaska Airlines (Dark Blue)
    'NK': '#FFE500', // Spirit (Yellow)
    'F9': '#006643', // Frontier (Green)
    'AC': '#EF3340', // Air Canada (Red)
    'KL': '#00A1DE', // KLM (Blue)
    'QF': '#E40000', // Qantas (Red)
    'NZ': '#000000', // Air New Zealand (Black)
    'AI': '#ED1B24', // Air India (Red)
    '6E': '#005DAA', // Indigo (Blue)
};

// Fallback: Generate a consistent color from the string
export const getAirlineColor = (iata) => {
    if (!iata) return '#3b82f6'; // Default Blue

    // Check explicit mapping
    if (airlineColors[iata.toUpperCase()]) {
        return airlineColors[iata.toUpperCase()];
    }

    // Generate hash-based color
    let hash = 0;
    for (let i = 0; i < iata.length; i++) {
        hash = iata.charCodeAt(i) + ((hash << 5) - hash);
    }

    // Convert to hex, ensuring it's dark/rich enough for a gradient base
    const c = (hash & 0x00FFFFFF).toString(16).toUpperCase();
    return '#' + '00000'.substring(0, 6 - c.length) + c;
};
