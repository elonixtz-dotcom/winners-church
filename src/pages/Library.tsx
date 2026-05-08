import { Search, Play, Headphones, Book, Mic } from 'lucide-react';

const categories = [
  { id: 'all', label: 'All', icon: Play },
  { id: 'sermons', label: 'Sermons', icon: Mic },
  { id: 'music', label: 'Music', icon: Headphones },
  { id: 'teaching', label: 'Teaching', icon: Book },
];

const content = [
  {
    id: 1,
    title: 'Faith That Moves Mountains',
    subtitle: 'Bishop David Oyedepo',
    type: 'sermon',
    duration: '45:32',
    views: '125K',
    thumbnail: 'from-blue-600 to-purple-600'
  },
  {
    id: 2,
    title: 'Winners Anthem',
    subtitle: 'Winners Chapel Choir',
    type: 'music',
    duration: '4:55',
    views: '89K',
    thumbnail: 'from-green-600 to-teal-600'
  },
  {
    id: 3,
    title: 'Walking in Divine Favor',
    subtitle: 'Pastor Enoch Adejare',
    type: 'teaching',
    duration: '32:15',
    views: '67K',
    thumbnail: 'from-amber-600 to-orange-600'
  },
  {
    id: 4,
    title: 'Power of Thanksgiving',
    subtitle: 'Bishop David Oyedepo',
    type: 'sermon',
    duration: '52:18',
    views: '203K',
    thumbnail: 'from-red-600 to-pink-600'
  },
  {
    id: 5,
    title: 'Seasons of Breakthrough',
    subtitle: 'Winners Chapel Worship',
    type: 'music',
    duration: '6:22',
    views: '156K',
    thumbnail: 'from-indigo-600 to-blue-600'
  },
  {
    id: 6,
    title: 'Understanding Your Destiny',
    subtitle: 'Prophet Joshua O.',
    type: 'teaching',
    duration: '38:45',
    views: '92K',
    thumbnail: 'from-emerald-600 to-green-600'
  }
];

export default function Library() {
  return (
    <div className="pt-14">
      <div className="sticky top-14 bg-black z-30 px-4 py-3 border-b border-gray-800">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-bold">Library</h1>
          <button className="p-2 text-gray-400">
            <Search size={20} />
          </button>
        </div>

        <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-2">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <button
                key={cat.id}
                className="flex items-center gap-2 px-4 py-2 bg-gray-800 rounded-full text-sm font-medium text-gray-300 flex-shrink-0"
              >
                <Icon size={16} />
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="px-4 py-4">
        <div className="grid grid-cols-2 gap-4">
          {content.map((item) => (
            <div key={item.id} className="bg-gray-900 rounded-xl overflow-hidden">
              <div className={`h-32 bg-gradient-to-br ${item.thumbnail} relative`}>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                    <Play size={24} className="text-white ml-1" fill="white" />
                  </div>
                </div>
                <div className="absolute bottom-2 right-2 bg-black/70 px-2 py-1 rounded text-xs">
                  {item.duration}
                </div>
                {item.type === 'music' && (
                  <div className="absolute top-2 left-2 bg-pink-500 px-2 py-1 rounded text-xs font-bold">
                    MUSIC
                  </div>
                )}
              </div>

              <div className="p-3">
                <h4 className="font-semibold text-sm line-clamp-2 mb-1">{item.title}</h4>
                <p className="text-xs text-gray-400">{item.subtitle}</p>
                <p className="text-xs text-gray-500 mt-1">{item.views} views</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}