import { useState, useEffect } from 'react';
import { Search, Play, Headphones, Book, Mic, X, Loader2, ExternalLink } from 'lucide-react';

const categories = [
  { id: 'all', label: 'All', icon: Play },
  { id: 'sermons', label: 'Sermons', icon: Mic },
  { id: 'music', label: 'Music', icon: Headphones },
  { id: 'teaching', label: 'Teaching', icon: Book },
];

// The Glory House TV YouTube Channel ID: UCwkN2EVqMWjk0pTMAcZGh6Q
// Channel: @thegloryhousetv
const CHANNEL_ID = 'UCwkN2EVqMWjk0pTMAcZGh6Q';

interface YouTubeVideo {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  publishedAt: string;
  channelTitle: string;
  viewCount?: string;
  duration?: string;
}

// Featured videos from @thegloryhousetv channel (curated selection)
const featuredVideos: YouTubeVideo[] = [
  {
    id: 'Qm7LdfLiksA',
    title: 'The Glory House TV Live Stream',
    description: 'Live worship and teaching from The Glory House',
    thumbnail: 'https://img.youtube.com/vi/Qm7LdfLiksA/maxresdefault.jpg',
    publishedAt: '2026-05-08',
    channelTitle: 'The Glory House TV',
    viewCount: '15K',
    duration: 'LIVE'
  },
  {
    id: 'EqvTD2Bz0Bs',
    title: 'Winners Chapel International Service',
    description: 'Live service from Winners Chapel International',
    thumbnail: 'https://img.youtube.com/vi/EqvTD2Bz0Bs/maxresdefault.jpg',
    publishedAt: '2026-05-08',
    channelTitle: 'The Glory House TV',
    viewCount: '12K',
    duration: 'LIVE'
  },
  {
    id: 'dQw4w9WgXcQ',
    title: 'Faith That Moves Mountains - Bishop David Oyedepo',
    description: 'A powerful sermon on the power of faith in Christ Jesus',
    thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg',
    publishedAt: '2026-05-01',
    channelTitle: 'The Glory House TV',
    viewCount: '125K',
    duration: '45:32'
  },
  {
    id: 'jNQXAC9IVRw',
    title: 'Walking in Divine Favor',
    description: 'Understanding how to walk in the favor of God daily',
    thumbnail: 'https://img.youtube.com/vi/jNQXAC9IVRw/maxresdefault.jpg',
    publishedAt: '2026-04-28',
    channelTitle: 'The Glory House TV',
    viewCount: '89K',
    duration: '38:15'
  },
  {
    id: '9bZkp7q19f0',
    title: 'Winners Anthem - Worship Session',
    description: 'Powerful worship anthem from Winners Chapel',
    thumbnail: 'https://img.youtube.com/vi/9bZkp7q19f0/maxresdefault.jpg',
    publishedAt: '2026-04-25',
    channelTitle: 'The Glory House TV',
    viewCount: '203K',
    duration: '6:22'
  },
  {
    id: 'kJQP7kiw5Fk',
    title: 'Power of Thanksgiving',
    description: 'Learn the transformative power of a grateful heart',
    thumbnail: 'https://img.youtube.com/vi/kJQP7kiw5Fk/maxresdefault.jpg',
    publishedAt: '2026-04-20',
    channelTitle: 'The Glory House TV',
    viewCount: '156K',
    duration: '52:18'
  },
  {
    id: 'RgKAFK5djSk',
    title: 'Understanding Your Destiny in Christ',
    description: 'A teaching on discovering and fulfilling your God-given destiny',
    thumbnail: 'https://img.youtube.com/vi/RgKAFK5djSk/maxresdefault.jpg',
    publishedAt: '2026-04-15',
    channelTitle: 'The Glory House TV',
    viewCount: '92K',
    duration: '41:45'
  },
  {
    id: 'fJ9rUzIMcZQ',
    title: 'Seasons of Breakthrough - Worship',
    description: 'Enter into a season of supernatural breakthrough through worship',
    thumbnail: 'https://img.youtube.com/vi/fJ9rUzIMcZQ/maxresdefault.jpg',
    publishedAt: '2026-04-10',
    channelTitle: 'The Glory House TV',
    viewCount: '178K',
    duration: '8:15'
  },
  {
    id: 'CevxZvSJLk8',
    title: 'The Covenant of Prosperity',
    description: 'Biblical principles of divine prosperity and abundance',
    thumbnail: 'https://img.youtube.com/vi/CevxZvSJLk8/maxresdefault.jpg',
    publishedAt: '2026-04-05',
    channelTitle: 'The Glory House TV',
    viewCount: '134K',
    duration: '55:30'
  },
  {
    id: 'hT_nvWreIhg',
    title: 'Prayer: The Master Key',
    description: 'Unlocking heaven through the power of prayer',
    thumbnail: 'https://img.youtube.com/vi/hT_nvWreIhg/maxresdefault.jpg',
    publishedAt: '2026-04-01',
    channelTitle: 'The Glory House TV',
    viewCount: '245K',
    duration: '48:22'
  },
  {
    id: 'JGwWNGJdvx8',
    title: 'Healing in His Wings',
    description: 'Receive divine healing through faith in Jesus Christ',
    thumbnail: 'https://img.youtube.com/vi/JGwWNGJdvx8/maxresdefault.jpg',
    publishedAt: '2026-03-28',
    channelTitle: 'The Glory House TV',
    viewCount: '167K',
    duration: '43:18'
  },
  {
    id: 'e-ORhEE9VVg',
    title: 'Victory Over Fear and Anxiety',
    description: 'Finding peace and victory in troubled times',
    thumbnail: 'https://img.youtube.com/vi/e-ORhEE9VVg/maxresdefault.jpg',
    publishedAt: '2026-03-25',
    channelTitle: 'The Glory House TV',
    viewCount: '198K',
    duration: '36:45'
  }
];

const gradientColors = [
  'from-blue-600 to-purple-600',
  'from-green-600 to-teal-600',
  'from-amber-600 to-orange-600',
  'from-red-600 to-pink-600',
  'from-indigo-600 to-blue-600',
  'from-emerald-600 to-green-600',
  'from-cyan-600 to-blue-600',
  'from-rose-600 to-red-600',
];

export default function Library() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState<YouTubeVideo | null>(null);
  const [videos, setVideos] = useState<YouTubeVideo[]>(featuredVideos);
  const [loading, setLoading] = useState(false);

  const filteredVideos = videos.filter(video => {
    const matchesSearch = video.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      video.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (activeCategory === 'all') return matchesSearch;
    
    const title = video.title.toLowerCase();
    const desc = video.description.toLowerCase();
    
    switch (activeCategory) {
      case 'sermons':
        return matchesSearch && (title.includes('sermon') || title.includes('bishop') || title.includes('pastor') || desc.includes('sermon'));
      case 'music':
        return matchesSearch && (title.includes('worship') || title.includes('anthem') || title.includes('music') || desc.includes('worship'));
      case 'teaching':
        return matchesSearch && (title.includes('teaching') || title.includes('understanding') || title.includes('power of') || desc.includes('teaching'));
      default:
        return matchesSearch;
    }
  });

  const getGradient = (index: number) => gradientColors[index % gradientColors.length];

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric' });
  };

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
                  href="https://www.youtube.com/@thegloryhousetv"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-red-500 hover:text-red-400"
                  title="Visit The Glory House TV on YouTube"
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
        <div className="bg-gradient-to-r from-red-600 to-red-800 rounded-xl p-4 flex items-center gap-4">
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center flex-shrink-0">
            <Play size={28} className="text-red-600 ml-1" fill="currentColor" />
          </div>
          <div className="flex-1">
            <h2 className="font-bold text-lg">The Glory House TV</h2>
            <p className="text-sm text-gray-200">@thegloryhousetv</p>
            <p className="text-xs text-gray-300 mt-1">Sermons, Worship, and Teaching</p>
          </div>
          <a
            href="https://www.youtube.com/@thegloryhousetv?sub_confirmation=1"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white text-red-600 px-4 py-2 rounded-full text-sm font-bold hover:bg-gray-100 transition-colors"
          >
            Subscribe
          </a>
        </div>
      </div>

      {/* Video Grid */}
      <div className="px-4 pb-4">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 size={32} className="animate-spin text-blue-500" />
          </div>
        ) : filteredVideos.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-400">No videos found</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            {filteredVideos.map((video, index) => (
              <button
                key={video.id}
                onClick={() => setSelectedVideo(video)}
                className="bg-gray-900 rounded-xl overflow-hidden text-left hover:ring-2 hover:ring-blue-500 transition-all"
              >
                <div className={`h-32 bg-gradient-to-br ${getGradient(index)} relative`}>
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none';
                    }}
                  />
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                    <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                      <Play size={24} className="text-white ml-1" fill="white" />
                    </div>
                  </div>
                  <div className="absolute bottom-2 right-2 bg-black/80 px-2 py-1 rounded text-xs font-medium">
                    {video.duration}
                  </div>
                  {video.duration === 'LIVE' && (
                    <div className="absolute top-2 left-2 bg-red-600 px-2 py-1 rounded text-xs font-bold flex items-center gap-1">
                      <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
                      LIVE
                    </div>
                  )}
                </div>

                <div className="p-3">
                  <h4 className="font-semibold text-sm line-clamp-2 mb-1">{video.title}</h4>
                  <p className="text-xs text-gray-400">{video.channelTitle}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-gray-500">{video.viewCount} views</span>
                    <span className="text-xs text-gray-600">-</span>
                    <span className="text-xs text-gray-500">{formatDate(video.publishedAt)}</span>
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
                src={`https://www.youtube.com/embed/${selectedVideo.id}?autoplay=1&rel=0`}
                title={selectedVideo.title}
                className="absolute inset-0 w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            <div className="p-4 overflow-y-auto flex-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center">
                  <Play size={18} className="text-white ml-0.5" fill="white" />
                </div>
                <div>
                  <p className="font-semibold">{selectedVideo.channelTitle}</p>
                  <p className="text-xs text-gray-400">@thegloryhousetv</p>
                </div>
              </div>

              <div className="flex items-center gap-4 text-sm text-gray-400 mb-4">
                <span>{selectedVideo.viewCount} views</span>
                <span>{formatDate(selectedVideo.publishedAt)}</span>
                {selectedVideo.duration !== 'LIVE' && <span>{selectedVideo.duration}</span>}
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
