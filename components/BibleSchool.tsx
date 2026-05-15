import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGraduationCap } from '@fortawesome/free-solid-svg-icons';

export default function BibleSchool() {
  return (
    <section className="py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl overflow-hidden shadow-lg shadow-blue-500/20">
          <div className="p-8">
            <h2 className="text-2xl font-bold mb-2">Apostolic & Bible Training</h2>
            <p className="text-gray-300 mb-4">Enter the School of Spiritual Foundation</p>
            <button className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full font-bold shadow-lg shadow-blue-500/50">Enroll</button>
          </div>
          <div className="h-48 bg-gradient-to-r from-gray-700 to-gray-800 flex items-center justify-center">
            <FontAwesomeIcon icon={faGraduationCap} className="text-5xl text-blue-400" />
          </div>
        </div>
      </div>
    </section>
  );
}
