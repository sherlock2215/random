const API_BASE = 'http://localhost:8080';

export const apiService = {
  getNearbyPlaces: async (lat, lng, mood = "🎨 Art & Culture", radius = 10000) => {
    try {
      const response = await fetch(
        `${API_BASE}/map/nearby?lat=${lat}&lng=${lng}&mood=${encodeURIComponent(mood)}&radius=${radius}`
      );

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching nearby places:', error);
      throw error;
    }
  }
};