import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { MapPin } from 'lucide-react';
import 'leaflet/dist/leaflet.css';

// Fix for default markers in react-leaflet
import L from 'leaflet';
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const InteractiveMap = ({ places, onPlaceSelect, userLocation }) => {
  const munichCenter = [48.1351, 11.5820];

  // Default to Munich center if no user location
  const center = userLocation ? [userLocation.lat, userLocation.lng] : munichCenter;

  return (
    <div className="h-full w-full">
      <MapContainer
        center={center}
        zoom={13}
        style={{ height: '100%', width: '100%' }}
        className="rounded-lg"
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />

        {/* User location marker */}
        {userLocation && (
          <Marker position={[userLocation.lat, userLocation.lng]}>
            <Popup>
              <div className="text-center">
                <MapPin className="w-4 h-4 text-blue-500 inline mr-1" />
                <strong>Your Location</strong>
              </div>
            </Popup>
          </Marker>
        )}

        {/* Place markers */}
        {places.map((place) => (
          <Marker
            key={place.properties.id}
            position={[
              place.geometry.coordinates[1],
              place.geometry.coordinates[0]
            ]}
            eventHandlers={{
              click: () => onPlaceSelect(place),
            }}
          >
            <Popup>
              <div className="min-w-[200px]">
                <h3 className="font-bold text-lg mb-1">{place.properties.name}</h3>
                <p className="text-sm text-gray-600 mb-2">{place.properties.address}</p>
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center">
                    ⭐ {place.properties.rating}
                    <span className="text-gray-500 ml-1">
                      ({place.properties.total_ratings})
                    </span>
                  </span>
                  {place.properties.open_now && (
                    <span className="text-green-600 font-medium">Open</span>
                  )}
                </div>
                <button
                  onClick={() => onPlaceSelect(place)}
                  className="w-full mt-2 bg-blue-500 hover:bg-blue-600 text-white py-1 px-3 rounded text-sm"
                >
                  View Details
                </button>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default InteractiveMap;