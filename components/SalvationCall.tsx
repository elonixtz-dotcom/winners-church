import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMobileAlt } from '@fortawesome/free-solid-svg-icons';

export default function SalvationCall() {
  return (
    <section className="py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-8 border border-blue-500/30 shadow-lg shadow-blue-500/20">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-6 md:mb-0 md:pr-8">
              <h2 className="text-2xl font-bold mb-4">Be saved today! Tomorrow is late!<br/>Jesus knocks at the door of your heart</h2>
              <button className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full font-bold shadow-lg shadow-blue-500/50 hover:scale-105 transition-transform">
                Let Christ In
              </button>
            </div>
            <div className="md:w-1/2 flex justify-center">
              <div className="bg-gray-800 rounded-lg w-64 h-64 flex items-center justify-center">
                <FontAwesomeIcon icon={faMobileAlt} className="text-5xl text-blue-400" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
