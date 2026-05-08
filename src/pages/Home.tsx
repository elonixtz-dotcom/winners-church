import { useState } from 'react';
import { Play, Eye, MessageCircle, Clock, ChevronRight, Star, BookOpen, Globe, GraduationCap, Radio, ExternalLink, Share2, Users } from 'lucide-react';

// Official Live Streams from Living Faith Church Worldwide (@lfcww)
const liveStreams = [
  {
    id: 1,
    title: 'Faith Tabernacle International HQ',
    subtitle: 'Ota, Ogun State - Nigeria',
    viewers: '28K',
    isLive: true,
    videoId: 'x4bsCyI0GpU',
    color: 'from-blue-600 to-blue-800',
    description: 'Faith Tabernacle Canaanland - Headquarters of Living Faith Church Worldwide (Winners Chapel)'
  },
  {
    id: 2,
    title: 'Winners Chapel DSM',
    subtitle: 'Dar es Salaam, Tanzania',
    viewers: '230',
    isLive: true,
    videoId: 'EqvTD2Bz0Bs',
    color: 'from-green-600 to-green-800',
    description: 'Winners Chapel International Dar es Salaam - East Africa Regional Headquarters'
  },
  {
    id: 3,
    title: 'Winners Chapel Maryland USA',
    subtitle: 'Baltimore, Maryland',
    viewers: '1.2K',
    isLive: false,
    videoId: 'ozN2og-LrHw',
    color: 'from-red-600 to-red-800',
    description: 'Winners Chapel International Maryland - North America'
  },
  {
    id: 4,
    title: 'Winners Chapel London',
    subtitle: 'Dartford, United Kingdom',
    viewers: '890',
    isLive: false,
    videoId: '8hUUWzvxWJA',
    color: 'from-purple-600 to-purple-800',
    description: 'Winners Chapel International UK - Europe Regional Centre'
  }
];

const quickActions = [
  { label: 'DOMI Stream', icon: Radio, color: 'bg-blue-600', url: 'https://www.youtube.com/@lfcww/live' },
  { label: 'EJTV', icon: Play, color: 'bg-pink-600', url: 'https://www.youtube.com/@DavidOyedepoMinistries' },
  { label: 'Livechat', icon: MessageCircle, color: 'bg-red-600', action: 'chat' }
];

const dailyBread = {
  title: "Don't Drift",
  date: '08 May 2026',
  scripture: 'We must give the more earnest heed to the things we have heard, lest we drift away.',
  reference: 'Hebrews 2:1',
  fullText: 'Drifting is gradual departure from the faith. It happens when we become careless about the word of God, prayerless in our daily living, and inconsistent in our walk with God. To avoid drifting, we must pay close attention to what we have heard and learned from God\'s Word. Stay anchored in the faith!'
};

const updates = [
  {
    title: 'WEEK OF SPIRITUAL EMPHASIS',
    subtitle: 'May 6-9, 2026 - A time of spiritual renewal and divine encounters',
    icon: BookOpen,
    color: 'bg-blue-600',
    link: '/library'
  },
  {
    title: 'GLOBAL OUTREACH',
    subtitle: 'Project 5 Million Souls - Join the harvest of souls worldwide',
    icon: Globe,
    color: 'bg-green-600',
    link: '/community'
  },
  {
    title: 'SSF 2026',
    subtitle: 'School of Spiritual Foundations - Cohort 1 Registration Open',
    icon: GraduationCap,
    color: 'bg-amber-600',
    link: '/discipleship'
  }
];

const upcomingEvents = [
  { title: 'Covenant Hour of Prayer', time: 'Daily 6:00 AM', day: 'Everyday' },
  { title: 'Midweek Service', time: 'Wednesday 5:30 PM', day: 'Wed' },
  { title: 'Faith Clinic', time: 'Thursday 5:30 PM', day: 'Thu' },
  { title: 'Sunday Worship Services', time: '6:30 AM, 8:20 AM, 10:05 AM', day: 'Sun' }
];

export default function Home() {
  const [activeStream, setActiveStream] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showDailyBread, setShowDailyBread] = useState(false);
  const [showSalvation, setShowSalvation] = useState(false);

  const getYouTubeThumbnail = (videoId: string) => {
    return `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
  };

  const handleQuickAction = (action: typeof quickActions[0]) => {
    if (action.url) {
      window.open(action.url, '_blank');
    } else if (action.action === 'chat') {
      // Could open a chat modal or redirect to community
      window.location.href = '/community';
    }
  };

  const handleShare = async () => {
    const stream = liveStreams[activeStream];
    try {
      await navigator.share({
        title: stream.title,
        text: `Watch ${stream.title} live on Winners Chapel App`,
        url: `https://www.youtube.com/watch?v=${stream.videoId}`
      });
    } catch {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(`https://www.youtube.com/watch?v=${stream.videoId}`);
    }
  };

  return (
    <div className="pt-14">
      {/* Live Stream Section */}
      <section className="relative">
        <div className={`relative h-56 md:h-72 bg-gradient-to-br ${liveStreams[activeStream].color} overflow-hidden`}>
          {!isPlaying ? (
            <>
              <img
                src={getYouTubeThumbnail(liveStreams[activeStream].videoId)}
                alt={liveStreams[activeStream].title}
                className="w-full h-full object-cover opacity-70"
                crossOrigin="anonymous"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            </>
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-black">
              <iframe
                src={`https://www.youtube.com/embed/${liveStreams[activeStream].videoId}?autoplay=1&rel=0&playsinline=1`}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                title={liveStreams[activeStream].title}
              />
            </div>
          )}

          {liveStreams[activeStream].isLive && (
            <div className="absolute top-4 left-4 flex items-center gap-2 bg-red-600 px-3 py-1.5 rounded-full shadow-lg">
              <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
              <span className="text-xs font-bold tracking-wide">LIVE</span>
            </div>
          )}

          <div className="absolute top-4 right-4 flex items-center gap-2">
            <div className="flex items-center gap-2 bg-black/60 backdrop-blur-sm px-3 py-1.5 rounded-full">
              <Eye size={14} />
              <span className="text-xs font-medium">{liveStreams[activeStream].viewers} watching</span>
            </div>
            <button
              onClick={handleShare}
              className="p-2 bg-black/60 backdrop-blur-sm rounded-full hover:bg-black/80 transition-colors"
            >
              <Share2 size={16} />
            </button>
          </div>

          {!isPlaying && (
            <button
              onClick={() => setIsPlaying(true)}
              className="absolute inset-0 flex items-center justify-center"
            >
              <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-white/30 transition-colors shadow-2xl">
                <Play size={36} className="text-white ml-1" fill="white" />
              </div>
            </button>
          )}

          {/* Stream Info Overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <h3 className="font-bold text-lg">{liveStreams[activeStream].title}</h3>
            <p className="text-sm text-gray-300">{liveStreams[activeStream].subtitle}</p>
          </div>
        </div>

        {/* Stream Controls */}
        <div className="px-4 py-3 bg-gray-900 flex items-center justify-between">
          <p className="text-sm text-gray-400 line-clamp-1 flex-1">{liveStreams[activeStream].description}</p>
          <div className="flex items-center gap-2 ml-4">
            {isPlaying && (
              <button
                onClick={() => setIsPlaying(false)}
                className="text-xs bg-gray-800 px-3 py-1.5 rounded-full hover:bg-gray-700"
              >
                Stop
              </button>
            )}
            <a
              href={`https://www.youtube.com/watch?v=${liveStreams[activeStream].videoId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white"
            >
              <ExternalLink size={18} />
            </a>
          </div>
        </div>

        {/* Stream Selector */}
        <div className="flex gap-2 p-4 overflow-x-auto hide-scrollbar">
          {liveStreams.map((stream, index) => (
            <button
              key={stream.id}
              onClick={() => {
                setActiveStream(index);
                setIsPlaying(false);
              }}
              className={`flex-shrink-0 px-4 py-2.5 rounded-full text-sm font-medium transition-all ${
                activeStream === index
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
              }`}
            >
              <span className="flex items-center gap-2">
                {stream.isLive && (
                  <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
                )}
                {stream.title.split(' ').slice(-2).join(' ')}
              </span>
            </button>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="flex gap-3 px-4 pb-4">
          {quickActions.map((action, index) => {
            const Icon = action.icon;
            return (
              <button
                key={index}
                onClick={() => handleQuickAction(action)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium text-white ${action.color} hover:opacity-90 transition-opacity shadow-md`}
              >
                <Icon size={16} />
                {action.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="px-4 mb-4">
        <div className="bg-gray-900 rounded-xl p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold">Service Schedule</h3>
            <Clock size={18} className="text-gray-400" />
          </div>
          <div className="space-y-3">
            {upcomingEvents.map((event, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-600/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-xs font-bold text-blue-400">{event.day}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm">{event.title}</p>
                  <p className="text-xs text-gray-400">{event.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project 5 Million */}
      <section className="px-4 mb-4">
        <div className="bg-gradient-to-br from-green-900 to-green-700 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <Users size={20} className="text-green-300" />
            <h3 className="font-bold">PROJECT 5 MILLION</h3>
          </div>
          <p className="text-sm text-green-200 mb-3">Global Soul Winning Initiative</p>
          <div className="flex items-baseline gap-2 mb-3">
            <span className="text-4xl font-bold">2,353,704</span>
            <span className="text-green-300 text-sm">souls won</span>
          </div>
          <div className="h-3 bg-green-900/50 rounded-full overflow-hidden mb-2">
            <div className="h-full bg-gradient-to-r from-green-400 to-green-300 rounded-full transition-all duration-1000" style={{ width: '47%' }} />
          </div>
          <div className="flex items-center justify-between">
            <p className="text-xs text-green-300">47% of 5 million goal</p>
            <button className="text-xs bg-white/20 px-3 py-1.5 rounded-full font-medium hover:bg-white/30 transition-colors">
              Join the Harvest
            </button>
          </div>
        </div>
      </section>

      {/* Salvation Call */}
      <section className="px-4 mb-4">
        <div className="bg-gradient-to-r from-amber-900 to-amber-700 rounded-xl p-4 flex items-center gap-4">
          <div className="w-14 h-14 bg-amber-500/30 rounded-full flex items-center justify-center flex-shrink-0">
            <Star size={28} className="text-amber-300" />
          </div>
          <div className="flex-1">
            <p className="font-bold">Get saved today!</p>
            <p className="text-sm text-amber-200">Tomorrow is late - Jesus knocks at your heart</p>
          </div>
          <button
            onClick={() => setShowSalvation(true)}
            className="bg-white text-amber-900 px-4 py-2.5 rounded-full text-sm font-bold hover:bg-amber-100 transition-colors shadow-lg flex-shrink-0"
          >
            Accept Christ
          </button>
        </div>
      </section>

      {/* Daily Bread */}
      <section className="px-4 mb-4">
        <div className="bg-gray-900 rounded-xl overflow-hidden">
          <div className="h-36 bg-gradient-to-br from-emerald-800 to-emerald-600 relative flex items-center justify-center">
            <div className="text-center">
              <BookOpen size={32} className="mx-auto mb-2 text-emerald-200" />
              <p className="text-sm text-emerald-200">Daily Bread</p>
              <h3 className="text-2xl font-bold mt-1">{dailyBread.title}</h3>
            </div>
          </div>
          <div className="p-4">
            <div className="flex items-center gap-2 text-sm text-gray-400 mb-3">
              <Clock size={14} />
              <span>{dailyBread.date}</span>
            </div>
            <p className="text-gray-300 italic mb-2">&ldquo;{dailyBread.scripture}&rdquo;</p>
            <p className="text-sm text-amber-500 font-medium mb-4">- {dailyBread.reference}</p>
            <button
              onClick={() => setShowDailyBread(true)}
              className="w-full bg-emerald-600 py-3 rounded-lg font-medium hover:bg-emerald-700 transition-colors"
            >
              Read Full Devotional
            </button>
          </div>
        </div>
      </section>

      {/* Updates Section */}
      <section className="px-4 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold">Updates</h2>
          <button className="text-blue-500 text-sm font-medium flex items-center gap-1">
            See All <ChevronRight size={16} />
          </button>
        </div>
        <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-2">
          {updates.map((update, index) => {
            const Icon = update.icon;
            return (
              <a
                key={index}
                href={update.link}
                className="flex-shrink-0 w-52 bg-gray-900 rounded-xl overflow-hidden hover:ring-2 hover:ring-blue-500 transition-all"
              >
                <div className={`h-28 ${update.color} flex items-center justify-center relative`}>
                  <Icon size={36} className="text-white/90" />
                </div>
                <div className="p-4">
                  <h4 className="font-bold text-sm mb-1">{update.title}</h4>
                  <p className="text-xs text-gray-400 line-clamp-2">{update.subtitle}</p>
                </div>
              </a>
            );
          })}
        </div>
      </section>

      {/* Daily Bread Modal */}
      {showDailyBread && (
        <div className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4">
          <div className="bg-gray-900 rounded-2xl max-w-md w-full max-h-[80vh] overflow-y-auto">
            <div className="h-32 bg-gradient-to-br from-emerald-800 to-emerald-600 flex items-center justify-center">
              <div className="text-center">
                <p className="text-sm text-emerald-200">Daily Bread</p>
                <h3 className="text-2xl font-bold">{dailyBread.title}</h3>
              </div>
            </div>
            <div className="p-6">
              <p className="text-sm text-gray-400 mb-4">{dailyBread.date}</p>
              <p className="text-lg text-gray-200 italic mb-4">&ldquo;{dailyBread.scripture}&rdquo;</p>
              <p className="text-amber-500 font-medium mb-6">- {dailyBread.reference}</p>
              <p className="text-gray-300 leading-relaxed mb-6">{dailyBread.fullText}</p>
              <button
                onClick={() => setShowDailyBread(false)}
                className="w-full bg-emerald-600 py-3 rounded-lg font-medium"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Salvation Modal */}
      {showSalvation && (
        <div className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4">
          <div className="bg-gray-900 rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="h-32 bg-gradient-to-br from-amber-700 to-amber-500 flex items-center justify-center">
              <div className="text-center">
                <Star size={40} className="mx-auto mb-2" />
                <h3 className="text-2xl font-bold">Salvation Prayer</h3>
              </div>
            </div>
            <div className="p-6">
              <p className="text-gray-300 leading-relaxed mb-4">
                If you want to accept Jesus Christ as your Lord and Savior, please pray this prayer sincerely from your heart:
              </p>
              <div className="bg-gray-800 rounded-lg p-4 mb-6">
                <p className="text-gray-200 italic leading-relaxed">
                  &ldquo;Lord Jesus, I come to You today. I am a sinner. Forgive me of my sins. 
                  Cleanse me with Your precious blood. I accept You as my Lord and Savior. 
                  Write my name in the Book of Life. I am now born again. Thank You Jesus!&rdquo;
                </p>
              </div>
              <p className="text-green-400 font-medium mb-4">
                Congratulations! If you prayed this prayer sincerely, you are now a child of God!
              </p>
              <p className="text-sm text-gray-400 mb-6">
                We encourage you to join a Bible-believing church, read your Bible daily, and pray always.
              </p>
              <div className="space-y-3">
                <a
                  href="/community"
                  className="block w-full bg-blue-600 py-3 rounded-lg font-medium text-center"
                >
                  Connect with Us
                </a>
                <button
                  onClick={() => setShowSalvation(false)}
                  className="w-full bg-gray-800 py-3 rounded-lg font-medium"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
