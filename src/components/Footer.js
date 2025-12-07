import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from './LanguageContext';
import { Phone, MapPin, Clock, Mail } from 'lucide-react';
import { restaurantInfo } from '../mock';

const Footer = () => {
  const { language } = useLanguage();

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Section */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-amber-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">ज</span>
              </div>
              <span className="font-bold text-white">
                {language === 'en' ? restaurantInfo.name : restaurantInfo.nameHi}
              </span>
            </div>
            <p className="text-sm leading-relaxed">
              {language === 'en'
                ? 'Honest North Indian flavour, tiny prices. Serving Shahdara since 1985.'
                : 'सच्चा उत्तर भारतीय स्वाद, कम दाम। 1985 से शाहदरा की सेवा में।'}
            </p>
            <div className="mt-4 flex items-center space-x-2">
              <div className="flex text-orange-400">
                {[...Array(5)].map((_, i) => (
                  <span key={i}>★</span>
                ))}
              </div>
              <span className="text-sm">
                {restaurantInfo.rating} ({restaurantInfo.reviewCount.toLocaleString()}{' '}
                {language === 'en' ? 'reviews' : 'समीक्षाएं'})
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">
              {language === 'en' ? 'Quick Links' : 'त्वरित लिंक'}
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/menu" className="hover:text-orange-400 transition-colors">
                  {language === 'en' ? 'Menu' : 'मेन्यू'}
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-orange-400 transition-colors">
                  {language === 'en' ? 'About Us' : 'हमारे बारे में'}
                </Link>
              </li>
              <li>
                <Link to="/order" className="hover:text-orange-400 transition-colors">
                  {language === 'en' ? 'Order Online' : 'ऑनलाइन ऑर्डर'}
                </Link>
              </li>
              <li>
                <Link to="/reservation" className="hover:text-orange-400 transition-colors">
                  {language === 'en' ? 'Book a Table' : 'टेबल बुक करें'}
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-orange-400 transition-colors">
                  {language === 'en' ? 'Gallery' : 'गैलरी'}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-4">
              {language === 'en' ? 'Contact' : 'संपर्क'}
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-3">
                <Phone className="w-4 h-4 mt-1 text-orange-400 flex-shrink-0" />
                <a
                  href={`tel:${restaurantInfo.phone}`}
                  className="hover:text-orange-400 transition-colors"
                >
                  {restaurantInfo.phone}
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 mt-1 text-orange-400 flex-shrink-0" />
                <span>{language === 'en' ? restaurantInfo.address : restaurantInfo.addressHi}</span>
              </li>
              <li className="flex items-start space-x-3">
                <Clock className="w-4 h-4 mt-1 text-orange-400 flex-shrink-0" />
                <span>{language === 'en' ? restaurantInfo.hours : restaurantInfo.hoursHi}</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="text-white font-semibold mb-4">
              {language === 'en' ? 'Opening Hours' : 'खुलने का समय'}
            </h3>
            <ul className="space-y-2 text-sm">
              <li className="flex justify-between">
                <span>{language === 'en' ? 'Monday - Sunday' : 'सोमवार - रविवार'}</span>
              </li>
              <li className="text-orange-400 font-medium">6:00 AM - 4:00 PM</li>
              <li className="text-orange-400 font-medium">6:00 PM - 11:00 PM</li>
              <li className="mt-4 text-xs bg-green-500/20 text-green-400 px-3 py-2 rounded-lg inline-block">
                {language === 'en' ? '🟢 Open Now' : '🟢 अभी खुला है'}
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p>
            © 2025 {language === 'en' ? restaurantInfo.name : restaurantInfo.nameHi}.{' '}
            {language === 'en' ? 'All rights reserved.' : 'सर्वाधिकार सुरक्षित।'}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;