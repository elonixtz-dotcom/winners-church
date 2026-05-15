import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPhone, faMapMarkerAlt, faGlobe } from '@fortawesome/free-solid-svg-icons';

export default function ContactSection() {
  return (
    <section className="py-4 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-300">
          <div className="flex items-center gap-2">
            <FontAwesomeIcon icon={faPhone} className="text-blue-400" />
            <span>022 284 2863</span>
          </div>
          <div className="flex items-center gap-2">
            <FontAwesomeIcon icon={faMapMarkerAlt} className="text-blue-400" />
            <span>Ukonga Banana, Dar es Salaam</span>
          </div>
          <a 
            href="https://facebook.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:text-blue-400 transition-colors"
          >
            <FontAwesomeIcon icon={faGlobe} className="text-blue-400" />
            <span>Facebook</span>
          </a>
        </div>
      </div>
    </section>
  );
}
