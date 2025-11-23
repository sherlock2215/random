import React, { useState, useEffect } from 'react';
import { MapPin, Navigation, Loader } from 'lucide-react';
import InteractiveMap from './components/Map/InteractiveMap';
import MoodSelector from './components/UI/MoodSelector';
import { apiService } from './services/api';

const App = () => {
  const [places, setPlaces] = useState([]);
  const [selectedMood, setSelectedMood] = useState("🎨 Art & Culture");
  const [userLocation, setUserLocation] = useState(null);
  const [selectedPlace, setSelectedPlace] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Get user's location
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        () => {
          console.log('Using default Munich location');
          setUserLocation({ lat: 48.1351, lng: 11.5820 });
        }
      );
    }
  }, []);

  // Fetch places when mood or location changes
  useEffect(() => {
    if (userLocation) {
      fetchPlaces();
    }
  }, [selectedMood, userLocation]);

  const fetchPlaces = async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await apiService.getNearbyPlaces(
        userLocation.lat,
        userLocation.lng,
        selectedMood
      );

      setPlaces(data.features || []);
    } catch (err) {
      setError('Failed to load places. Please try again.');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handlePlaceSelect = (place) => {
    setSelectedPlace(place);
  };

  return (
    <div className="h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-sm border-b z-10">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                <Navigation className="text-white w-6 h-6" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Munich Companion</h1>
                <p className="text-gray-600 text-sm">Discover places based on your mood</p>
              </div>
            </div>

            {userLocation && (
              <div className="flex items-center text-sm text-gray-600">
                <MapPin className="w-4 h-4 mr-1" />
                <span>
                  {userLocation.lat.toFixed(4)}, {userLocation.lng.toFixed(4)}
                </span>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex flex-col max-w-7xl mx-auto w-full px-4 py-6">
        {/* Mood Selector */}
        <MoodSelector
          selectedMood={selectedMood}
          onMoodChange={setSelectedMood}
        />

        {/* Status */}
        {loading && (
          <div className="flex items-center justify-center py-8">
            <Loader className="w-6 h-6 animate-spin text-blue-500 mr-2" />
            <span className="text-gray-600">Finding {selectedMood} places...</span>
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {/* Results Info */}
        {!loading && places.length > 0 && (
          <div className="text-sm text-gray-600 mb-4">
            Found {places.length} {selectedMood} places near you
          </div>
        )}

        {/* Map */}
        <div className="flex-1 bg-white rounded-lg shadow-sm border overflow-hidden">
          <InteractiveMap
            places={places}
            userLocation={userLocation}
            onPlaceSelect={handlePlaceSelect}
          />
        </div>

        {/* Selected Place Details */}
        {selectedPlace && (
          <div className="mt-4 bg-white rounded-lg shadow-sm border p-4">
            <h3 className="font-bold text-lg mb-2">{selectedPlace.properties.name}</h3>
            <p className="text-gray-600 mb-2">{selectedPlace.properties.address}</p>
            <div className="flex items-center justify-between text-sm">
              <span>⭐ {selectedPlace.properties.rating} ({selectedPlace.properties.total_ratings} reviews)</span>
              {selectedPlace.properties.open_now ? (
                <span className="text-green-600">🟢 Open Now</span>
              ) : (
                <span className="text-red-600">🔴 Closed</span>
              )}
            </div>
            <button
              onClick={() => setSelectedPlace(null)}
              className="mt-3 text-blue-500 hover:text-blue-700 text-sm"
            >
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;