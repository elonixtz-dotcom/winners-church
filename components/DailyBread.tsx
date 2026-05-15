import Image from 'next/image';

export default function DailyBread() {
  return (
    <section className="py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="bg-gray-800 rounded-2xl overflow-hidden shadow-lg shadow-blue-500/20">
          <div className="bg-gray-900 p-6">
            <div className="flex flex-col md:flex-row">
              <div className="md:w-1/3 mb-4 md:mb-0 md:pr-4">
                <div className="relative rounded-lg h-48 overflow-hidden">
                  <Image 
                    src="/gallery/Screenshot 2026-05-05 181202.png" 
                    alt="Pastor Daniel Leba" 
                    fill 
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="md:w-2/3">
                <h3 className="text-xl font-bold mb-2">Daily Bread with Pastor Daniel Leba</h3>
                <p className="text-gray-300 mb-2">Message Title (dynamic)</p>
                <p className="text-sm text-gray-400 mb-4">Jun 15, 2023</p>
                <p className="mb-4 italic text-blue-300">"For I know the plans I have for you, declares the Lord, plans to prosper you and not to harm you, to give you hope and a future."</p>
                <button className="px-4 py-2 bg-blue-600 rounded-full hover:bg-blue-700 shadow-lg shadow-blue-500/50">Read More</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
