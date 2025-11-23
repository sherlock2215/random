import React from 'react';

const moods = [
  "🎨 Art & Culture",
  "🎉 Party / Pub Crawl",
  "🏛️ History",
  "🌿 Nature / Relax",
  "🍽️ Food Tour",
  "⚽ Sports & Activities",
  "👨‍👨‍👧 Family Friendly",
  "💫 Hidden Gems"
];

const MoodSelector = ({ selectedMood, onMoodChange }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm border p-4 mb-4">
      <h3 className="font-semibold text-gray-800 mb-3">Choose Your Mood</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
        {moods.map((mood) => (
          <button
            key={mood}
            onClick={() => onMoodChange(mood)}
            className={`p-3 rounded-lg border-2 text-sm font-medium transition-all ${
              selectedMood === mood
                ? 'border-blue-500 bg-blue-50 text-blue-700'
                : 'border-gray-200 hover:border-gray-300 text-gray-700'
            }`}
          >
            {mood}
          </button>
        ))}
      </div>
    </div>
  );
};

export default MoodSelector;