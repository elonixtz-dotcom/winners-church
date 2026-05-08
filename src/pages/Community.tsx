import { useState } from 'react';
import { Search, Users, Heart, MessageCircle, Eye, Plus } from 'lucide-react';

const tabs = ['All Posts', 'Following', 'Community Trends'];

const posts = [
  {
    id: 1,
    author: 'Winners Chapel DSM',
    handle: '@winnersdsm',
    time: '2h ago',
    content: 'SSF CRUSADE DAY 3. WE SAY THANK YOU JESUS 🙏🏾 #WinnersChapel #SSF2026 #GodIsGood',
    likes: 24,
    comments: 8,
    views: 156,
    color: 'bg-green-600'
  },
  {
    id: 2,
    author: 'Sarah Mwakasege',
    handle: '@sarahmwakasege',
    time: '4h ago',
    content: 'Be filled with the Word, the Spirit and the Power of God. Prioritise Daily Revelation Over Occasional Encounters. #Faith #WordOfGod',
    likes: 45,
    comments: 12,
    views: 342,
    color: 'bg-blue-600'
  },
  {
    id: 3,
    author: 'Emmanuel Kipokolo',
    handle: '@emmanuelkipokolo',
    time: '6h ago',
    content: 'God is doing a new thing in my life! Trust His timing and watch Him work. #Blessings #FaithJourney',
    likes: 67,
    comments: 19,
    views: 523,
    color: 'bg-amber-600'
  },
  {
    id: 4,
    author: 'Grace Ministries',
    handle: '@graceministries',
    time: '1d ago',
    content: 'Join us this Sunday for life-changing worship! Service times: 6:30am, 8:20am & 10:05am at Banana-Ukonga. #Worship #ChurchFamily',
    likes: 89,
    comments: 34,
    views: 891,
    color: 'bg-purple-600'
  }
];

export default function Community() {
  const [activeTab, setActiveTab] = useState('All Posts');
  const [likedPosts, setLikedPosts] = useState<number[]>([]);

  const handleLike = (postId: number) => {
    setLikedPosts(prev =>
      prev.includes(postId)
        ? prev.filter(id => id !== postId)
        : [...prev, postId]
    );
  };

  return (
    <div className="pt-14">
      <div className="sticky top-14 bg-black z-30 border-b border-gray-800">
        <div className="flex items-center justify-between px-4 py-3">
          <h1 className="text-xl font-bold">Community</h1>
          <div className="flex items-center gap-2">
            <button className="p-2 text-gray-400">
              <Users size={20} />
            </button>
            <button className="p-2 text-gray-400">
              <Search size={20} />
            </button>
          </div>
        </div>

        <div className="flex px-4">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab
                  ? 'text-white border-blue-500'
                  : 'text-gray-500 border-transparent'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 py-4">
        {posts.map((post) => (
          <div key={post.id} className="bg-gray-900 rounded-xl p-4 mb-4">
            <div className="flex items-start gap-3 mb-3">
              <div className={`w-10 h-10 rounded-full ${post.color} flex items-center justify-center flex-shrink-0`}>
                <span className="text-white font-bold text-sm">{post.author[0]}</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-semibold">{post.author}</span>
                  <span className="text-gray-500 text-sm">{post.handle}</span>
                  <span className="text-gray-600 text-sm">· {post.time}</span>
                </div>
              </div>
              <button className="text-gray-500 p-1">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                  <circle cx="10" cy="4" r="1.5" />
                  <circle cx="10" cy="10" r="1.5" />
                  <circle cx="10" cy="16" r="1.5" />
                </svg>
              </button>
            </div>

            <p className="text-gray-200 mb-4 whitespace-pre-wrap">{post.content}</p>

            <div className="bg-gray-800 rounded-xl h-48 mb-4 flex items-center justify-center">
              <span className="text-gray-600 text-sm">Image</span>
            </div>

            <div className="flex items-center justify-between text-gray-400">
              <button
                onClick={() => handleLike(post.id)}
                className={`flex items-center gap-2 transition-colors ${
                  likedPosts.includes(post.id) ? 'text-red-500' : 'hover:text-red-500'
                }`}
              >
                <Heart
                  size={18}
                  fill={likedPosts.includes(post.id) ? 'currentColor' : 'none'}
                />
                <span>{post.likes + (likedPosts.includes(post.id) ? 1 : 0)}</span>
              </button>

              <button className="flex items-center gap-2 hover:text-blue-500 transition-colors">
                <MessageCircle size={18} />
                <span>{post.comments}</span>
              </button>

              <div className="flex items-center gap-2">
                <Eye size={18} />
                <span>{post.views}</span>
              </div>

              <button className="p-2 hover:text-blue-500 transition-colors">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
                  <polyline points="16 6 12 2 8 6" />
                  <line x1="12" y1="2" x2="12" y2="15" />
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>

      <button className="fixed bottom-24 right-4 w-14 h-14 bg-primary rounded-2xl flex items-center justify-center shadow-lg">
        <Plus size={24} className="text-white" />
      </button>
    </div>
  );
}