import Image from 'next/image';

const images = [
  { src: "/gallery/Screenshot 2026-05-05 181202.png", alt: "Winners Chapel Gallery 1" },
  { src: "/gallery/Screenshot 2026-05-05 181230.png", alt: "Winners Chapel Gallery 2" },
  { src: "/gallery/Screenshot 2026-05-05 181256.png", alt: "Winners Chapel Gallery 3" },
  { src: "/gallery/Screenshot 2026-05-05 181312.png", alt: "Winners Chapel Gallery 4" },
  { src: "/gallery/Screenshot 2026-05-05 181344.png", alt: "Winners Chapel Gallery 5" },
];

export default function Gallery() {
  return (
    <section className="py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl font-bold mb-4">Gallery</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((img, index) => (
            <div key={index} className="relative aspect-square rounded-xl overflow-hidden shadow-lg shadow-blue-500/20">
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover hover:scale-105 transition-transform"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
