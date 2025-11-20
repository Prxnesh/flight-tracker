const API_KEY = '54c6b063bc4bba40bfbfa646ebb3f2d7';
const BASE_URL = 'http://api.aviationstack.com/v1';

export const fetchFlightData = async (flightNumber) => {
  // Aviation Stack expects flight_iata (e.g. AA123)
  try {
    const response = await fetch(`${BASE_URL}/flights?access_key=${API_KEY}&flight_iata=${flightNumber}`);
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    const data = await response.json();
    // The API returns { data: [...] }
    // We want the most recent flight if multiple are returned, or just the first one.
    // Often flight_iata returns multiple for different dates. We should probably pick the active one or latest.
    // For simplicity, let's return the first one for now, or filter by 'active' if possible.
    // But the prompt just says "gives you start time...".
    return data.data && data.data.length > 0 ? data.data[0] : null;
  } catch (error) {
    console.error('Error fetching flight data:', error);
    throw error;
  }
};
