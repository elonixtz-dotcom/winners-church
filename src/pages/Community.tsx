import { useState } from 'react';
import { Search, Users, Heart, MessageCircle, Eye, Plus, X, Send, MapPin, Calendar, Share2, Bookmark, MoreHorizontal } from 'lucide-react';

const tabs = ['All Posts', 'Testimonies', 'Prayer Requests', 'Announcements'];

interface Post {
  id: number;
  author: string;
  handle: string;
  time: string;
  content: string;
  likes: number;
  comments: number;
  views: number;
  color: string;
  type: 'testimony' | 'prayer' | 'announcement' | 'general';
  location?: string;
  image?: string;
}

const posts: Post[] = [
  {
    id: 1,
    author: 'Living Faith Church DSM',
    handle: '@lfcdsm',
    time: '2h ago',
    content: 'WEEK OF SPIRITUAL EMPHASIS Day 2! The atmosphere was charged with the presence of God. Bishop David Oyedepo delivered a powerful word on "Understanding Your Covenant Rights". #WSE2026 #WinnersChapel #LivingFaithChurch',
    likes: 324,
    comments: 48,
    views: 2156,
    color: 'bg-blue-600',
    type: 'announcement',
    location: 'Faith Tabernacle, Ota'
  },
  {
    id: 2,
    author: 'Sarah Mwakasege',
    handle: '@sarahmwakasege',
    time: '4h ago',
    content: 'TESTIMONY! Glory to God! After 7 years of waiting, God blessed us with twins! The prophetic word from last year\'s Shiloh came to pass. Nothing is impossible with God! #GodIsFaithful #Testimony #WinnersChapel',
    likes: 567,
    comments: 89,
    views: 3420,
    color: 'bg-green-600',
    type: 'testimony'
  },
  {
    id: 3,
    author: 'Emmanuel Kipokolo',
    handle: '@emmanuelkipokolo',
    time: '6h ago',
    content: 'PRAYER REQUEST: Please join me in prayer for my upcoming final exams. I decree that wisdom and understanding shall be my portion. Isaiah 54:13 - All thy children shall be taught of the LORD. Amen!',
    likes: 145,
    comments: 67,
    views: 890,
    color: 'bg-amber-600',
    type: 'prayer'
  },
  {
    id: 4,
    author: 'Winners Chapel Tanzania',
    handle: '@winnerstz',
    time: '8h ago',
    content: 'ANNOUNCEMENT: Covenant Hour of Prayer holds every morning at 6:00 AM. Come and experience the power of corporate prayer! Location: Winners Chapel DSM - Banana Ukonga. See you there! #CHOP #Prayer',
    likes: 189,
    comments: 34,
    views: 1291,
    color: 'bg-purple-600',
    type: 'announcement',
    location: 'Banana-Ukonga, DSM'
  },
  {
    id: 5,
    author: 'Grace Okonkwo',
    handle: '@graceokonkwo',
    time: '1d ago',
    content: 'TESTIMONY OF HEALING! I came to church in a wheelchair last month, but today I walked out on my own two feet! The doctors said I would never walk again, but God said otherwise. To God be all the glory! #Healed #Miracle',
    likes: 892,
    comments: 156,
    views: 5670,
    color: 'bg-red-600',
    type: 'testimony'
  },
  {
    id: 6,
    author: 'David Oyedepo Jr',
    handle: '@davidoyedepojr',
    time: '1d ago',
    content: 'The power of the Word cannot be overemphasized. When you are full of the Word, you become full of light. And when you are full of light, darkness has no place in your life. Stay in the Word! #Faith #Word',
    likes: 1234,
    comments: 201,
    views: 8900,
    color: 'bg-blue-700',
    type: 'general'
  }
];

const prayerPoints = [
  'Father, we thank You for Your faithfulness over Living Faith Church Worldwide',
  'We pray for divine protection over our families and loved ones',
  'We declare open doors and supernatural breakthroughs this season',
  'We pray for the salvation of souls worldwide - Project 5 Million'
];

export default function Community() {
  const [activeTab, setActiveTab] = useState('All Posts');
  const [likedPosts, setLikedPosts] = useState<number[]>([]);
  const [savedPosts, setSavedPosts] = useState<number[]>([]);
  const [showCompose, setShowCompose] = useState(false);
  const [showPrayer, setShowPrayer] = useState(false);
  const [newPost, setNewPost] = useState('');
  const [postType, setPostType] = useState<'general' | 'testimony' | 'prayer'>('general');

  const handleLike = (postId: number) => {
    setLikedPosts(prev =>
      prev.includes(postId)
        ? prev.filter(id => id !== postId)
        : [...prev, postId]
    );
  };

  const handleSave = (postId: number) => {
    setSavedPosts(prev =>
      prev.includes(postId)
        ? prev.filter(id => id !== postId)
        : [...prev, postId]
    );
  };

  const handleShare = async (post: Post) => {
    try {
      await navigator.share({
        title: `${post.author} on Winners Chapel`,
        text: post.content,
        url: window.location.href
      });
    } catch {
      navigator.clipboard.writeText(post.content);
    }
  };

  const filteredPosts = posts.filter(post => {
    if (activeTab === 'All Posts') return true;
    if (activeTab === 'Testimonies') return post.type === 'testimony';
    if (activeTab === 'Prayer Requests') return post.type === 'prayer';
    if (activeTab === 'Announcements') return post.type === 'announcement';
    return true;
  });

  return (
    <div className="pt-14">
      <div className="sticky top-14 bg-black z-30 border-b border-gray-800">
        <div className="flex items-center justify-between px-4 py-3">
          <h1 className="text-xl font-bold">Community</h1>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowPrayer(true)}
              className="p-2 text-amber-500 hover:text-amber-400"
              title="Prayer Points"
            >
              <Users size={20} />
            </button>
            <button className="p-2 text-gray-400 hover:text-white">
              <Search size={20} />
            </button>
          </div>
        </div>

        <div className="flex px-2 overflow-x-auto hide-scrollbar">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                activeTab === tab
                  ? 'text-white border-blue-500'
                  : 'text-gray-500 border-transparent hover:text-gray-300'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 py-4">
        {filteredPosts.map((post) => (
          <div key={post.id} className="bg-gray-900 rounded-xl p-4 mb-4">
            <div className="flex items-start gap-3 mb-3">
              <div className={`w-12 h-12 rounded-full ${post.color} flex items-center justify-center flex-shrink-0`}>
                <span className="text-white font-bold">{post.author[0]}</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-semibold">{post.author}</span>
                  <span className="text-gray-500 text-sm">{post.handle}</span>
                  <span className="text-gray-600 text-sm">- {post.time}</span>
                </div>
                {post.location && (
                  <div className="flex items-center gap-1 text-gray-500 text-xs mt-0.5">
                    <MapPin size={12} />
                    <span>{post.location}</span>
                  </div>
                )}
              </div>
              <button className="text-gray-500 p-1 hover:text-white">
                <MoreHorizontal size={20} />
              </button>
            </div>

            {/* Post Type Badge */}
            {post.type !== 'general' && (
              <div className="mb-3">
                <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                  post.type === 'testimony' ? 'bg-green-600/20 text-green-400' :
                  post.type === 'prayer' ? 'bg-amber-600/20 text-amber-400' :
                  'bg-blue-600/20 text-blue-400'
                }`}>
                  {post.type === 'testimony' ? 'TESTIMONY' :
                   post.type === 'prayer' ? 'PRAYER REQUEST' : 'ANNOUNCEMENT'}
                </span>
              </div>
            )}

            <p className="text-gray-200 mb-4 whitespace-pre-wrap leading-relaxed">{post.content}</p>

            <div className="flex items-center justify-between text-gray-400 pt-3 border-t border-gray-800">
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

              <button
                onClick={() => handleSave(post.id)}
                className={`p-2 transition-colors ${
                  savedPosts.includes(post.id) ? 'text-amber-500' : 'hover:text-amber-500'
                }`}
              >
                <Bookmark size={18} fill={savedPosts.includes(post.id) ? 'currentColor' : 'none'} />
              </button>

              <button
                onClick={() => handleShare(post)}
                className="p-2 hover:text-blue-500 transition-colors"
              >
                <Share2 size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Floating Action Button */}
      <button
        onClick={() => setShowCompose(true)}
        className="fixed bottom-24 right-4 w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg hover:bg-blue-700 transition-colors"
      >
        <Plus size={24} className="text-white" />
      </button>

      {/* Compose Modal */}
      {showCompose && (
        <div className="fixed inset-0 bg-black/95 z-50">
          <div className="flex items-center justify-between p-4 border-b border-gray-800">
            <button
              onClick={() => setShowCompose(false)}
              className="text-gray-400 hover:text-white"
            >
              <X size={24} />
            </button>
            <h2 className="font-bold">New Post</h2>
            <button
              onClick={() => {
                // Handle post submission
                setShowCompose(false);
                setNewPost('');
              }}
              disabled={!newPost.trim()}
              className="bg-blue-600 px-4 py-2 rounded-full text-sm font-bold disabled:opacity-50"
            >
              Post
            </button>
          </div>

          <div className="p-4">
            {/* Post Type Selector */}
            <div className="flex gap-2 mb-4">
              {(['general', 'testimony', 'prayer'] as const).map((type) => (
                <button
                  key={type}
                  onClick={() => setPostType(type)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    postType === type
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                  }`}
                >
                  {type === 'general' ? 'General' :
                   type === 'testimony' ? 'Testimony' : 'Prayer Request'}
                </button>
              ))}
            </div>

            <textarea
              value={newPost}
              onChange={(e) => setNewPost(e.target.value)}
              placeholder={
                postType === 'testimony' ? "Share your testimony..." :
                postType === 'prayer' ? "Share your prayer request..." :
                "What's on your mind?"
              }
              className="w-full h-48 bg-transparent text-lg resize-none outline-none placeholder:text-gray-600"
              autoFocus
            />
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-800 flex items-center justify-between">
            <div className="flex items-center gap-4 text-gray-400">
              <button className="hover:text-white">
                <Calendar size={20} />
              </button>
              <button className="hover:text-white">
                <MapPin size={20} />
              </button>
            </div>
            <span className="text-sm text-gray-500">{newPost.length}/500</span>
          </div>
        </div>
      )}

      {/* Prayer Points Modal */}
      {showPrayer && (
        <div className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4">
          <div className="bg-gray-900 rounded-2xl max-w-md w-full max-h-[80vh] overflow-y-auto">
            <div className="h-24 bg-gradient-to-br from-amber-700 to-amber-500 flex items-center justify-center">
              <div className="text-center">
                <Users size={28} className="mx-auto mb-1" />
                <h3 className="font-bold">Prayer Points for Today</h3>
              </div>
            </div>
            <div className="p-6">
              <div className="space-y-4 mb-6">
                {prayerPoints.map((point, index) => (
                  <div key={index} className="flex gap-3">
                    <span className="w-6 h-6 bg-amber-600 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                      {index + 1}
                    </span>
                    <p className="text-gray-300 leading-relaxed">{point}</p>
                  </div>
                ))}
              </div>
              <button
                onClick={() => setShowPrayer(false)}
                className="w-full bg-amber-600 py-3 rounded-lg font-medium"
              >
                Amen!
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
