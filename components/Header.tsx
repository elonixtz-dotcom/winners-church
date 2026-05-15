import Image from 'next/image';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBell, faComments } from '@fortawesome/free-solid-svg-icons';

export default function Header() {
  return (
    <header className="flex items-center justify-between p-4 bg-black/50 sticky top-0 z-50">
      <div className="w-12 h-12 rounded-full overflow-hidden">
        <Image 
          src="/logo.jpeg" 
          alt="Winners Chapel Logo" 
          width={48} 
          height={48} 
          className="object-cover w-full h-full"
        />
      </div>
      
      <div className="text-center">
        <h1 className="text-sm font-bold">Winners Chapel International</h1>
        <p className="text-xs text-red-400 font-medium tracking-wider">HOME OF SIGNS AND WONDER</p>
      </div>
      
      <div className="flex items-center space-x-4">
        <div className="relative">
          <FontAwesomeIcon icon={faBell} className="text-xl cursor-pointer" />
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">99+</span>
        </div>
        <FontAwesomeIcon icon={faComments} className="text-xl cursor-pointer" />
      </div>
    </header>
  );
}
