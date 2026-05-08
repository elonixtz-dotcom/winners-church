import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Share2, Maximize2, ThumbsUp, MessageCircle } from 'lucide-react';

export default function VideoPlayer() {
  const { videoId } = useParams<{ videoId: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  
  const title = searchParams.get('title') || 'Living Faith Church Worldwide';
  const isLive = searchParams.get('live') === 'true';

  const handleShare = async () => {
    const url = `https://www.youtube.com/watch?v=${videoId}`;
    try {
      await navigator.share({
        title: title,
        text: `Watch: ${title}`,
        url: url
      });
    } catch {
      navigator.clipboard.writeText(url);
    }
  };

  const openFullscreen = () => {
    const iframe = document.querySelector('iframe');
    if (iframe?.requestFullscreen) {
      iframe.requestFullscreen();
    }
  };

  return (
    <div className="min-h-screen bg-black flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-gray-900/80 backdrop-blur-sm fixed top-0 left-0 right-0 z-50">
        <button
          onClick={() => navigate(-1)}
          className="p-2 hover:bg-gray-800 rounded-full transition-colors"
        >
          <ArrowLeft size={24} />
        </button>
        <div className="flex items-center gap-2">
          {isLive && (
            <div className="flex items-center gap-1.5 bg-red-600 px-3 py-1 rounded-full">
              <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
              <span className="text-xs font-bold">LIVE</span>
            </div>
          )}
          <button
            onClick={openFullscreen}
            className="p-2 hover:bg-gray-800 rounded-full transition-colors"
          >
            <Maximize2 size={20} />
          </button>
          <button
            onClick={handleShare}
            className="p-2 hover:bg-gray-800 rounded-full transition-colors"
          >
            <Share2 size={20} />
          </button>
          <a
            href={`https://www.youtube.com/watch?v=${videoId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 hover:bg-gray-800 rounded-full transition-colors"
          >
            <ExternalLink size={20} />
          </a>
        </div>
      </div>

      {/* Video Player - Full Width */}
      <div className="flex-1 flex items-center justify-center pt-16">
        <div className="w-full aspect-video max-h-[70vh]">
          <iframe
            src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&playsinline=1&modestbranding=1`}
            title={title}
            className="w-full h-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen; web-share"
            allowFullScreen
          />
        </div>
      </div>

      {/* Video Info */}
      <div className="p-4 bg-gray-900">
        <h1 className="font-bold text-lg mb-2 line-clamp-2">{title}</h1>
        <div className="flex items-center gap-4 mb-4">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
              <span className="font-bold text-sm">LFC</span>
            </div>
            <div>
              <p className="text-sm font-medium">Living Faith Church Worldwide</p>
              <p className="text-xs text-gray-400">@lfcww</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <a
            href={`https://www.youtube.com/watch?v=${videoId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 bg-gray-800 py-3 rounded-lg hover:bg-gray-700 transition-colors"
          >
            <ThumbsUp size={18} />
            <span className="text-sm font-medium">Like on YouTube</span>
          </a>
          <a
            href={`https://www.youtube.com/watch?v=${videoId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 bg-gray-800 py-3 rounded-lg hover:bg-gray-700 transition-colors"
          >
            <MessageCircle size={18} />
            <span className="text-sm font-medium">Live Chat</span>
          </a>
        </div>

        {/* Watch on YouTube Button */}
        <a
          href={`https://www.youtube.com/watch?v=${videoId}`}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full bg-red-600 py-3 rounded-lg font-medium text-center mt-4 hover:bg-red-700 transition-colors"
        >
          Watch on YouTube for Full Experience
        </a>
      </div>
    </div>
  );
}
