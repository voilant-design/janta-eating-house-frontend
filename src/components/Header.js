import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from './LanguageContext';
import { Button } from './ui/button';
import { Phone, Menu, X, Languages } from 'lucide-react';
import { restaurantInfo } from '../mock';

const Header = () => {
  const { language, toggleLanguage } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { path: '/', label: 'Home', labelHi: 'होम' },
    { path: '/menu', label: 'Menu', labelHi: 'मेन्यू' },
    { path: '/about', label: 'About', labelHi: 'हमारे बारे में' },
    { path: '/order', label: 'Order', labelHi: 'ऑर्डर' },
    { path: '/reservation', label: 'Book Table', labelHi: 'टेबल बुक करें' },
    { path: '/gallery', label: 'Gallery', labelHi: 'गैलरी' },
    { path: '/contact', label: 'Contact', labelHi: 'संपर्क' }
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md' : 'bg-white/95 backdrop-blur-sm'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-amber-600 rounded-lg flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-xl">ज</span>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg leading-tight text-gray-900">
                {language === 'en' ? restaurantInfo.name : restaurantInfo.nameHi}
              </span>
              <span className="text-xs text-orange-600">Since 1985</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  location.pathname === item.path
                    ? 'bg-orange-50 text-orange-600'
                    : 'text-gray-700 hover:bg-gray-50 hover:text-orange-600'
                }`}
              >
                {language === 'en' ? item.label : item.labelHi}
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center space-x-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleLanguage}
              className="hidden sm:flex items-center space-x-2"
            >
              <Languages className="w-4 h-4" />
              <span>{language === 'en' ? 'हिन्दी' : 'English'}</span>
            </Button>

            <a href={`tel:${restaurantInfo.phone}`}>
              <Button size="sm" className="hidden sm:flex bg-orange-600 hover:bg-orange-700 text-white">
                <Phone className="w-4 h-4 mr-2" />
                {language === 'en' ? 'Call Now' : 'कॉल करें'}
              </Button>
            </a>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden pb-4 border-t border-gray-100 mt-2">
            <nav className="flex flex-col space-y-1 pt-4">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                    location.pathname === item.path
                      ? 'bg-orange-50 text-orange-600'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {language === 'en' ? item.label : item.labelHi}
                </Link>
              ))}
              <button
                onClick={() => {
                  toggleLanguage();
                  setIsMobileMenuOpen(false);
                }}
                className="px-4 py-3 text-left text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-lg flex items-center"
              >
                <Languages className="w-4 h-4 mr-2" />
                {language === 'en' ? 'Switch to Hindi' : 'Switch to English'}
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;