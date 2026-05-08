import { useState } from 'react';
import { Search, Play, Headphones, Book, Mic, X, ExternalLink, Youtube } from 'lucide-react';

const categories = [
  { id: 'all', label: 'All', icon: Play },
  { id: 'sermons', label: 'Sermons', icon: Mic },
  { id: 'testimonies', label: 'Testimonies', icon: Headphones },
  { id: 'services', label: 'Services', icon: Book },
];

// Living Faith Church Worldwide - Official YouTube Channel: @lfcww
// Channel ID: UCJSeJIgdkzXbH9V0S62Jjfw
const CHANNEL_HANDLE = '@lfcww';

interface Video {
  id: string;
  title: string;
  description: string;
  duration: string;
  views: string;
  date: string;
  category: 'sermons' | 'testimonies' | 'services';
}

// Actual videos from Living Faith Church Worldwide YouTube Channel (@lfcww)
const channelVideos: Video[] = [
  // Live Streams / Services
  {
    id: 'x4bsCyI0GpU',
    title: 'COVENANT HOUR OF PRAYER | 8, MAY 2026 | FAITH TABERNACLE OTA',
    description: 'Welcome to Our Covenant Hour of Prayer. If you have recently given your life to Christ, kindly complete the decision form.',
    duration: '1:10:11',
    views: '28K',
    date: 'Streamed 7h ago',
    category: 'services'
  },
  {
    id: '8hUUWzvxWJA',
    title: 'DAY 2: WEEK OF SPIRITUAL EMPHASIS | 7, MAY 2026 | FAITH TABERNACLE OTA',
    description: 'Welcome to Our Week of Spiritual Emphasis - Day 2. Bishop David Oyedepo ministers the word.',
    duration: '2:06:26',
    views: '41K',
    date: 'Streamed 17h ago',
    category: 'services'
  },
  {
    id: 'uA0hlwBvnCs',
    title: 'DAY 1: WEEK OF SPIRITUAL EMPHASIS | 6, MAY 2026 | FAITH TABERNACLE OTA',
    description: 'Welcome to Our Week of Spiritual Emphasis. A time of divine encounter and spiritual refreshing.',
    duration: '2:12:48',
    views: '55K',
    date: 'Streamed 1d ago',
    category: 'services'
  },
  {
    id: 'ozN2og-LrHw',
    title: 'LIBERATION MANDATE ANNIVERSARY THANKSGIVING SERVICE | 3, MAY 2026',
    description: 'Welcome to Our Liberation Mandate 45 Years Anniversary Thanksgiving Service at Faith Tabernacle Ota.',
    duration: '6:24:37',
    views: '186K',
    date: 'Streamed 5d ago',
    category: 'services'
  },
  {
    id: 'EqvTD2Bz0Bs',
    title: 'SPECIAL LIBERATION 45 YEARS CELEBRATION IMPARTATION SERVICE | 2, MAY 2026',
    description: 'Welcome to Our Special Liberation 45 Years Celebration Impartation Service at Faith Tabernacle Ota.',
    duration: '4:23:13',
    views: '226K',
    date: 'Streamed 6d ago',
    category: 'services'
  },
  {
    id: '1t47fCfsW4A',
    title: 'COVENANT HOUR OF PRAYER | 7, MAY 2026 | FAITH TABERNACLE OTA',
    description: 'Join us for a powerful time of prayer and intercession at the Covenant Hour of Prayer.',
    duration: '1:01:28',
    views: '32K',
    date: 'Streamed 1d ago',
    category: 'services'
  },
  {
    id: 's9pbDGOdsx0',
    title: 'COVENANT DAY OF VENGEANCE SERVICE | 19, APRIL 2026 | FAITH TABERNACLE OTA',
    description: 'Welcome to Our Covenant Day of Vengeance Service. A time of divine intervention and breakthrough.',
    duration: '1:03:08',
    views: '193K',
    date: 'Streamed 2w ago',
    category: 'services'
  },
  {
    id: 'WJg-CA2CFV8',
    title: 'COVENANT DAY OF EXEMPTION SERVICE | 1, MARCH 2026 | FAITH TABERNACLE OTA',
    description: 'Welcome to Our Covenant Day of Exemption Service. Experience divine exemption from every evil.',
    duration: '1:05:11',
    views: '145K',
    date: '2mo ago',
    category: 'services'
  },
  // Testimonies
  {
    id: 'BCxaOuyopD4',
    title: 'Striking Testimony: God Gave the Church Victory',
    description: 'An amazing testimony of how God gave victory to the church in a challenging situation.',
    duration: '5:36',
    views: '12K',
    date: '1d ago',
    category: 'testimonies'
  },
  {
    id: 'TJlKRRP3nzY',
    title: 'Striking Testimony: How Can You Be in Doubt',
    description: 'A powerful testimony that will remove every doubt from your heart about God\'s faithfulness.',
    duration: '5:41',
    views: '15K',
    date: '2d ago',
    category: 'testimonies'
  },
  {
    id: 'vyCTuMToCyo',
    title: 'From Relationship Breakup to Breakthrough',
    description: 'A life-changing testimony of how God turned a painful breakup into a season of breakthrough.',
    duration: '25:48',
    views: '89K',
    date: '3d ago',
    category: 'testimonies'
  },
  {
    id: 'tw38bmkcitY',
    title: 'Striking Testimony: I Saw the Need for Excellence',
    description: 'A testimony about the pursuit of excellence in life and ministry.',
    duration: '7:00',
    views: '8K',
    date: '4d ago',
    category: 'testimonies'
  },
  {
    id: 'TKTmu1ldTTk',
    title: 'Striking Testimony: Angels Came to Hold His Head',
    description: 'An incredible testimony of angelic intervention in a life-threatening situation.',
    duration: '6:30',
    views: '25K',
    date: '5d ago',
    category: 'testimonies'
  },
  {
    id: 'FahcbxOoPvg',
    title: 'Striking Testimony: Rescued from Depression',
    description: 'A testimony of divine deliverance from the grip of depression.',
    duration: '7:30',
    views: '32K',
    date: '1w ago',
    category: 'testimonies'
  },
  {
    id: 'Zen8ZJRpWuM',
    title: 'Striking Testimony: God Held my Hands',
    description: 'A touching testimony of God\'s guidance and protection through difficult times.',
    duration: '4:27',
    views: '18K',
    date: '1w ago',
    category: 'testimonies'
  },
  {
    id: 'qq1Kj-2LazU',
    title: 'God Preserved the Life of My Baby',
    description: 'A miraculous testimony of how God preserved the life of a newborn baby.',
    duration: '8:21',
    views: '45K',
    date: '1w ago',
    category: 'testimonies'
  },
  {
    id: 'ZuYILMPpaj4',
    title: 'Striking Testimony: Healed via Praise',
    description: 'A testimony of divine healing received through praise and worship.',
    duration: '1:40',
    views: '22K',
    date: '2w ago',
    category: 'testimonies'
  },
  {
    id: 'uw-1DhBDEO0',
    title: 'Striking Testimony: SS Turn To AS',
    description: 'A medical miracle testimony - Sickle cell genotype supernaturally changed.',
    duration: '4:50',
    views: '67K',
    date: '2w ago',
    category: 'testimonies'
  },
  // Sermons
  {
    id: 'Mj4mBvLQZac',
    title: 'Bishop David Oyedepo - The Power of Faith',
    description: 'A powerful sermon by Bishop David Oyedepo on the unlimited power of faith.',
    duration: '1:08:27',
    views: '156K',
    date: '1w ago',
    category: 'sermons'
  },
  {
    id: 'eMVWKCDTQvc',
    title: 'Understanding Your Covenant Rights - Bishop Oyedepo',
    description: 'Learn about your covenant rights as a child of God in this insightful message.',
    duration: '1:28:50',
    views: '92K',
    date: '2w ago',
    category: 'sermons'
  },
  {
    id: 'PVIp8hDBocs',
    title: 'Walking in Divine Health - Faith Tabernacle',
    description: 'Discover the secrets to walking in divine health according to God\'s Word.',
    duration: '2:01:49',
    views: '78K',
    date: '2w ago',
    category: 'sermons'
  },
  {
    id: 'AaB2q7gZXLo',
    title: 'The Winning Life - Bishop David Oyedepo',
    description: 'A life-transforming message on how to live a victorious Christian life.',
    duration: '1:02:07',
    views: '134K',
    date: '3w ago',
    category: 'sermons'
  },
  {
    id: 'jMVAp2hEAig',
    title: 'Prosperity by the Word - Living Faith Church',
    description: 'Understanding biblical prosperity and how to access it through God\'s Word.',
    duration: '1:04:13',
    views: '112K',
    date: '3w ago',
    category: 'sermons'
  },
  {
    id: 'jMJpBwpTbdY',
    title: 'Breaking Financial Limitations - Winners Chapel',
    description: 'Prophetic insights on breaking free from financial limitations.',
    duration: '1:01:22',
    views: '198K',
    date: '1mo ago',
    category: 'sermons'
  },
];

const categoryColors = {
  sermons: 'from-blue-600 to-blue-800',
  testimonies: 'from-green-600 to-green-800',
  services: 'from-amber-600 to-amber-800',
};

export default function Library() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);

  const filteredVideos = channelVideos.filter(video => {
    const matchesSearch = video.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      video.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (activeCategory === 'all') return matchesSearch;
    return matchesSearch && video.category === activeCategory;
  });

  return (
    <div className="pt-14">
      <div className="sticky top-14 bg-black z-30 px-4 py-3 border-b border-gray-800">
        <div className="flex items-center justify-between mb-4">
          {showSearch ? (
            <div className="flex-1 flex items-center gap-2">
              <div className="flex-1 relative">
                <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search videos..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-gray-800 rounded-full pl-10 pr-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                  autoFocus
                />
              </div>
              <button
                onClick={() => {
                  setShowSearch(false);
                  setSearchQuery('');
                }}
                className="p-2 text-gray-400"
              >
                <X size={20} />
              </button>
            </div>
          ) : (
            <>
              <h1 className="text-xl font-bold">Library</h1>
              <div className="flex items-center gap-2">
                <a
                  href={`https://www.youtube.com/${CHANNEL_HANDLE}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-red-500 hover:text-red-400"
                  title="Visit Living Faith Church Worldwide on YouTube"
                >
                  <ExternalLink size={20} />
                </a>
                <button
                  onClick={() => setShowSearch(true)}
                  className="p-2 text-gray-400"
                >
                  <Search size={20} />
                </button>
              </div>
            </>
          )}
        </div>

        <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-2">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium flex-shrink-0 transition-colors ${
                  isActive
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                }`}
              >
                <Icon size={16} />
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Channel Banner */}
      <div className="px-4 py-4">
        <div className="bg-gradient-to-r from-blue-800 to-blue-600 rounded-xl p-4 flex items-center gap-4">
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center flex-shrink-0">
            <Youtube size={28} className="text-red-600" />
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="font-bold text-lg">Living Faith Church Worldwide</h2>
            <p className="text-sm text-gray-200">{CHANNEL_HANDLE} - 1.07M subscribers</p>
            <p className="text-xs text-gray-300 mt-1 truncate">David Oyedepo Ministry International</p>
          </div>
          <a
            href={`https://www.youtube.com/${CHANNEL_HANDLE}?sub_confirmation=1`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-red-600 text-white px-4 py-2 rounded-full text-sm font-bold hover:bg-red-700 transition-colors flex-shrink-0"
          >
            Subscribe
          </a>
        </div>
      </div>

      {/* Video Grid */}
      <div className="px-4 pb-4">
        {filteredVideos.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-400">No videos found</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            {filteredVideos.map((video) => (
              <button
                key={video.id}
                onClick={() => setSelectedVideo(video)}
                className="bg-gray-900 rounded-xl overflow-hidden text-left hover:ring-2 hover:ring-blue-500 transition-all"
              >
                <div className={`h-32 bg-gradient-to-br ${categoryColors[video.category]} relative`}>
                  <img
                    src={`https://img.youtube.com/vi/${video.id}/mqdefault.jpg`}
                    alt={video.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none';
                    }}
                  />
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                    <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                      <Play size={24} className="text-white ml-1" fill="white" />
                    </div>
                  </div>
                  <div className="absolute bottom-2 right-2 bg-black/80 px-2 py-1 rounded text-xs font-medium">
                    {video.duration}
                  </div>
                </div>

                <div className="p-3">
                  <h4 className="font-semibold text-sm line-clamp-2 mb-1">{video.title}</h4>
                  <p className="text-xs text-gray-400">Living Faith Church</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-gray-500">{video.views} views</span>
                    <span className="text-xs text-gray-600">-</span>
                    <span className="text-xs text-gray-500">{video.date}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Video Player Modal */}
      {selectedVideo && (
        <div className="fixed inset-0 bg-black/95 z-50 flex flex-col">
          <div className="flex items-center justify-between p-4 border-b border-gray-800">
            <h2 className="font-bold text-lg line-clamp-1 flex-1 mr-4">{selectedVideo.title}</h2>
            <button
              onClick={() => setSelectedVideo(null)}
              className="p-2 text-gray-400 hover:text-white"
            >
              <X size={24} />
            </button>
          </div>

          <div className="flex-1 flex flex-col">
            <div className="relative w-full aspect-video bg-black">
              <iframe
                src={`https://www.youtube.com/embed/${selectedVideo.id}?autoplay=1&rel=0&playsinline=1`}
                title={selectedVideo.title}
                className="absolute inset-0 w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>

            <div className="p-4 overflow-y-auto flex-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                  <Youtube size={18} className="text-white" />
                </div>
                <div>
                  <p className="font-semibold">Living Faith Church Worldwide</p>
                  <p className="text-xs text-gray-400">{CHANNEL_HANDLE}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 text-sm text-gray-400 mb-4">
                <span>{selectedVideo.views} views</span>
                <span>{selectedVideo.date}</span>
                <span>{selectedVideo.duration}</span>
              </div>

              <p className="text-gray-300 text-sm leading-relaxed">{selectedVideo.description}</p>

              <div className="flex gap-3 mt-6">
                <a
                  href={`https://www.youtube.com/watch?v=${selectedVideo.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-red-600 py-3 rounded-lg font-medium text-center hover:bg-red-700 transition-colors"
                >
                  Watch on YouTube
                </a>
                <button
                  onClick={() => {
                    navigator.share?.({
                      title: selectedVideo.title,
                      url: `https://www.youtube.com/watch?v=${selectedVideo.id}`
                    });
                  }}
                  className="px-6 bg-gray-800 py-3 rounded-lg font-medium hover:bg-gray-700 transition-colors"
                >
                  Share
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
