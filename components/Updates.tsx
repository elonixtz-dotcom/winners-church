import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBookOpen, faChurch, faStar } from '@fortawesome/free-solid-svg-icons';

const updates = [
  { icon: faBookOpen, title: "Bible Study" },
  { icon: faChurch, title: "Weekly Service" },
  { icon: faStar, title: "Special Program" },
];

export default function Updates() {
  return (
    <section className="py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Updates</h2>
          <button className="text-blue-400 hover:text-blue-300">See All</button>
        </div>
        <div className="flex space-x-4 overflow-x-auto pb-4 scrollbar-hide">
          {updates.map((item, index) => (
            <div key={index} className="flex-shrink-0 w-64 bg-gray-800 rounded-2xl overflow-hidden shadow-lg shadow-blue-500/20 hover:translate-y-[-5px] transition-transform">
              <div className="h-32 bg-gray-700 flex items-center justify-center">
                <FontAwesomeIcon icon={item.icon} className="text-3xl text-blue-400" />
              </div>
              <div className="p-4">
                <h3 className="font-bold mb-1">{item.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
