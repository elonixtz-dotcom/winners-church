import { useState } from 'react';
import { Play, Eye, MessageCircle, Clock, ArrowRight, ChevronRight, Star, BookOpen, Globe, GraduationCap } from 'lucide-react';

const liveStreams = [
  {
    id: 1,
    title: 'Winners Chapel International HQ',
    subtitle: 'Faith Tabernacle, Ota - Nigeria',
    viewers: '28K',
    isLive: true,
    videoId: 'x4bsCyI0GpU',
    color: 'from-blue-600 to-blue-800'
  },
  {
    id: 2,
    title: 'Winners Chapel DSM',
    subtitle: 'Dar es Salaam, Tanzania',
    viewers: '230',
    isLive: true,
    videoId: 'EqvTD2Bz0Bs',
    color: 'from-green-600 to-green-800'
  }
];

const quickActions = [
  { label: 'EJTV', icon: Play, color: 'bg-blue-600' },
  { label: 'EJKTV', icon: Play, color: 'bg-pink-600' },
  { label: 'Livechat', icon: MessageCircle, color: 'bg-red-600' }
];

const dailyBread = {
  title: "Don't Drift",
  date: '05 May 2026',
  scripture: 'We must give the more earnest heed to the things we have heard, lest we drift away.',
  reference: 'Hebrews 2:1'
};

const updates = [
  {
    title: 'BIBLE STUDY',
    subtitle: 'Man shall not live by bread alone, but by every word that proceeds from the mouth of God.',
    icon: BookOpen,
    color: 'bg-blue-600'
  },
  {
    title: 'GLOBAL OUTREACH',
    subtitle: 'To the ends of the world. Southern Africa. Are you ready?',
    icon: Globe,
    color: 'bg-green-600'
  },
  {
    title: 'SSF 2026',
    subtitle: 'School of Spiritual Foundations Cohort 1',
    icon: GraduationCap,
    color: 'bg-amber-600'
  }
];

export default function Home() {
  const [activeStream, setActiveStream] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const getYouTubeThumbnail = (videoId: string) => {
    return `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
  };

  return (
    <div className="pt-14">
      {/* Live Stream Section */}
      <section className="relative">
        <div className={`relative h-52 md:h-64 bg-gradient-to-br ${liveStreams[activeStream].color} overflow-hidden`}>
          {!isPlaying ? (
            <>
              <img
                src={getYouTubeThumbnail(liveStreams[activeStream].videoId)}
                alt={liveStreams[activeStream].title}
                className="w-full h-full object-cover opacity-60"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                }}
              />
              <div className="absolute inset-0 bg-black/50" />
            </>
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-black">
              <iframe
                src={`https://www.youtube.com/embed/${liveStreams[activeStream].videoId}?autoplay=1`}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          )}

          {liveStreams[activeStream].isLive && (
            <div className="absolute top-4 left-4 flex items-center gap-2 bg-red-600 px-3 py-1 rounded-full">
              <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
              <span className="text-xs font-bold">LIVE</span>
            </div>
          )}

          <div className="absolute top-4 right-4 flex items-center gap-2 bg-black/50 px-3 py-1 rounded-full">
            <Eye size={14} />
            <span className="text-xs">{liveStreams[activeStream].viewers}</span>
          </div>

          {!isPlaying && (
            <button
              onClick={() => setIsPlaying(true)}
              className="absolute inset-0 flex items-center justify-center"
            >
              <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                <Play size={32} className="text-white ml-1" />
              </div>
            </button>
          )}
        </div>

        <div className="px-4 py-3 bg-gray-900">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold">{liveStreams[activeStream].title}</h3>
              <p className="text-sm text-gray-400">{liveStreams[activeStream].subtitle}</p>
            </div>
            <button onClick={() => setIsPlaying(false)} className="text-xs text-gray-400">
              {isPlaying ? 'Stop' : 'Watch'}
            </button>
          </div>
        </div>

        <div className="flex gap-2 p-4 overflow-x-auto hide-scrollbar">
          {liveStreams.map((stream, index) => (
            <button
              key={stream.id}
              onClick={() => {
                setActiveStream(index);
                setIsPlaying(false);
              }}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                activeStream === index
                  ? 'bg-primary text-white'
                  : 'bg-gray-800 text-gray-400'
              }`}
            >
              {stream.title.split(' ').slice(-2).join(' ')}
            </button>
          ))}
        </div>

        <div className="flex gap-3 px-4 pb-4">
          {quickActions.map((action, index) => {
            const Icon = action.icon;
            return (
              <button
                key={index}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium text-white ${action.color}`}
              >
                <Icon size={16} />
                {action.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* SSF Banner */}
      <section className="px-4 mb-4">
        <div className="relative h-32 rounded-xl overflow-hidden bg-gradient-to-r from-blue-900 to-blue-600">
          <div className="absolute inset-0 flex items-center">
            <div className="w-1/2 pl-6">
              <span className="text-amber-400 text-xs font-bold tracking-wider">SSF 2026</span>
              <h3 className="text-xl font-bold mt-1">School of Spiritual<br/>Foundations</h3>
              <p className="text-sm text-gray-300 mt-2">Cohort 1 Registration Open</p>
            </div>
            <div className="w-1/2 h-full">
              <div className="w-full h-full bg-gradient-to-l from-blue-800 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* Project 5 Million */}
      <section className="px-4 mb-4">
        <div className="bg-gray-900 rounded-xl p-4">
          <h3 className="text-lg font-bold mb-2">PROJECT 5 MILLION</h3>
          <div className="flex items-baseline gap-2 mb-3">
            <span className="text-3xl font-bold">2,353,704</span>
            <span className="text-gray-400 text-sm">souls won</span>
          </div>
          <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
            <div className="h-full bg-green-500 rounded-full" style={{ width: '47%' }} />
          </div>
          <p className="text-xs text-gray-500 mt-2">47% of goal reached</p>
        </div>
      </section>

      {/* Salvation Call */}
      <section className="px-4 mb-4">
        <div className="bg-gray-900 rounded-xl p-4 flex items-center gap-4">
          <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
            <Star size={24} className="text-primary" />
          </div>
          <div className="flex-1">
            <p className="font-semibold">Get saved today! Tomorrow is late!</p>
            <p className="text-sm text-gray-400">Jesus knocks at the door of your heart</p>
          </div>
          <button className="bg-blue-600 px-4 py-2 rounded-full text-sm font-medium">
            Let Christ in
          </button>
        </div>
      </section>

      {/* Daily Bread */}
      <section className="px-4 mb-4">
        <div className="bg-gray-900 rounded-xl overflow-hidden">
          <div className="h-40 bg-gradient-to-br from-green-800 to-green-600 relative">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <p className="text-sm text-gray-300">Daily Bread</p>
                <h3 className="text-xl font-bold mt-1">Don't Drift</h3>
              </div>
            </div>
          </div>
          <div className="p-4">
            <div className="flex items-center gap-2 text-sm text-gray-400 mb-3">
              <Clock size={14} />
              <span>{dailyBread.date}</span>
            </div>
            <p className="text-gray-300 italic mb-3">"{dailyBread.scripture}"</p>
            <p className="text-sm text-gray-500 mb-4">— {dailyBread.reference}</p>
            <button className="w-full bg-gray-800 py-3 rounded-lg font-medium">
              Read More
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
              <div
                key={index}
                className="flex-shrink-0 w-48 bg-gray-900 rounded-xl overflow-hidden"
              >
                <div className={`h-24 ${update.color} flex items-center justify-center relative`}>
                  <span className="text-4xl font-bold opacity-20 absolute">STUDY</span>
                  <Icon size={32} className="text-white relative z-10" />
                </div>
                <div className="p-3">
                  <h4 className="font-semibold text-sm">{update.title}</h4>
                  <p className="text-xs text-gray-400 mt-1 line-clamp-2">{update.subtitle}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
