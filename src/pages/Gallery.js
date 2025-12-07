import React from 'react';
import { useLanguage } from '../components/LanguageContext';
import { galleryImages } from '../mock';

const Gallery = () => {
  const { language } = useLanguage();

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 text-gray-900">
            {language === 'en' ? 'Gallery' : 'गैलरी'}
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {language === 'en'
              ? 'Take a visual tour of our delicious offerings'
              : 'हमारे स्वादिष्ट व्यंजनों की एक दृश्य यात्रा करें'}
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image) => (
            <div
              key={image.id}
              className="group relative aspect-square overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <img
                src={image.url}
                alt={language === 'en' ? image.alt : image.altHi}
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-white font-semibold text-lg">
                    {language === 'en' ? image.alt : image.altHi}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="inline-block bg-gradient-to-r from-orange-50 to-amber-50 rounded-2xl p-8">
            <h2 className="text-2xl md:text-3xl font-bold mb-4 text-gray-900">
              {language === 'en' ? 'Ready to taste?' : 'स्वाद लेने के लिए तैयार?'}
            </h2>
            <p className="text-gray-600 mb-6">
              {language === 'en'
                ? 'Visit us today or order online!'
                : 'आज ही हमारे यहां आएं या ऑनलाइन ऑर्डर करें!'}
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="/order" className="inline-block">
                <button className="px-8 py-3 bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-lg shadow-lg transition-colors">
                  {language === 'en' ? 'Order Now' : 'अभी ऑर्डर करें'}
                </button>
              </a>
              <a href="tel:09999009393" className="inline-block">
                <button className="px-8 py-3 bg-white hover:bg-gray-50 text-orange-600 font-semibold rounded-lg shadow-lg border-2 border-orange-600 transition-colors">
                  {language === 'en' ? 'Call Us' : 'हमें कॉल करें'}
                </button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Gallery;