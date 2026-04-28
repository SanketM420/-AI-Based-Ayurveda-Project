"use client";

interface PracticeLibraryProps {
  onExplore: (practiceType: string) => void;
}

export default function PracticeLibrary({ onExplore }: PracticeLibraryProps) {
  const practices = [
    {
      id: 'vata',
      title: 'Vata-Balancing Yoga',
      description: 'Grounding poses for stability',
      icon: '🧘‍♀️',
      color: 'purple'
    },
    {
      id: 'pitta',
      title: 'Pitta-Cooling Practices',
      description: 'Cooling poses and breathing',
      icon: '🌙',
      color: 'orange'
    },
    {
      id: 'meditation',
      title: 'Meditation & Pranayama',
      description: 'Breathing and mindfulness',
      icon: '🕉️',
      color: 'green'
    }
  ];

  const getButtonClass = (color: string) => {
    switch (color) {
      case 'purple': return 'bg-purple-600 hover:bg-purple-700';
      case 'orange': return 'bg-orange-600 hover:bg-orange-700';
      case 'green': return 'bg-green-600 hover:bg-green-700';
      default: return 'bg-gray-600 hover:bg-gray-700';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <h3 className="text-xl font-bold text-gray-800 mb-6">Practice Library</h3>
      <div className="grid md:grid-cols-3 gap-6">
        {practices.map((practice) => (
          <div key={practice.id} className="border rounded-lg p-4 text-center hover:shadow-md transition-shadow cursor-pointer">
            <div className={`w-16 h-16 bg-${practice.color}-100 rounded-full flex items-center justify-center mx-auto mb-4`}>
              <span className="text-2xl">{practice.icon}</span>
            </div>
            <h4 className="font-semibold text-gray-800 mb-2">{practice.title}</h4>
            <p className="text-sm text-gray-600 mb-3">{practice.description}</p>
            <button 
              className={`${getButtonClass(practice.color)} text-white px-4 py-2 rounded-md transition-colors`}
              onClick={() => onExplore(practice.title)}
            >
              Explore
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}