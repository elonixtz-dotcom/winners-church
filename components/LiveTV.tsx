import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlay } from '@fortawesome/free-solid-svg-icons';

export default function LiveTV() {
  return (
    <section className="py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl font-bold mb-2">Winners Chapel Live TV</h2>
        <p className="text-gray-400 mb-4">Streaming 24/7</p>
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl overflow-hidden shadow-lg shadow-blue-500/20">
          <div className="h-64 bg-gradient-to-r from-gray-700 to-gray-800 flex items-center justify-center">
            <button className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center shadow-lg shadow-red-500/50 hover:scale-110 transition-transform">
              <FontAwesomeIcon icon={faPlay} className="text-white" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
