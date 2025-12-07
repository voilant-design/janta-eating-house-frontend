import React from 'react';
import { useLanguage } from '../components/LanguageContext';
import { Card, CardContent } from '../components/ui/card';
import { Phone, MapPin, Clock, Mail, Navigation } from 'lucide-react';
import { restaurantInfo } from '../mock';
import { Button } from '../components/ui/button';

const Contact = () => {
  const { language } = useLanguage();

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 text-gray-900">
            {language === 'en' ? 'Contact Us' : 'संपर्क करें'}
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {language === 'en'
              ? 'We\'re here to serve you. Get in touch!'
              : 'हम आपकी सेवा के लिए यहां हैं। संपर्क में रहें!'}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto mb-16">
          {/* Contact Information Cards */}
          <div className="space-y-6">
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2 text-gray-900">
                      {language === 'en' ? 'Phone' : 'फोन'}
                    </h3>
                    <a
                      href={`tel:${restaurantInfo.phone}`}
                      className="text-orange-600 hover:text-orange-700 font-medium text-xl"
                    >
                      {restaurantInfo.phone}
                    </a>
                    <p className="text-sm text-gray-600 mt-1">
                      {language === 'en' ? 'Available during business hours' : 'कार्यालय समय के दौरान उपलब्ध'}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2 text-gray-900">
                      {language === 'en' ? 'Address' : 'पता'}
                    </h3>
                    <p className="text-gray-700 leading-relaxed">
                      {language === 'en' ? restaurantInfo.address : restaurantInfo.addressHi}
                    </p>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${restaurantInfo.mapCode}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block mt-3"
                    >
                      <Button size="sm" className="bg-orange-600 hover:bg-orange-700 text-white">
                        <Navigation className="w-4 h-4 mr-2" />
                        {language === 'en' ? 'Get Directions' : 'रास्ता देखें'}
                      </Button>
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-orange-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg mb-3 text-gray-900">
                      {language === 'en' ? 'Opening Hours' : 'खुलने का समय'}
                    </h3>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center pb-2 border-b border-gray-100">
                        <span className="font-semibold text-gray-700">
                          {language === 'en' ? 'Monday - Sunday' : 'सोमवार - रविवार'}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">{language === 'en' ? 'Morning' : 'सुबह'}</span>
                        <span className="font-semibold text-orange-600">6:00 AM - 4:00 PM</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">{language === 'en' ? 'Evening' : 'शाम'}</span>
                        <span className="font-semibold text-orange-600">6:00 PM - 11:00 PM</span>
                      </div>
                      <div className="mt-3 inline-block bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                        🟢 {language === 'en' ? 'Open Now' : 'अभी खुला है'}
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Map */}
          <div>
            <Card className="h-full shadow-xl overflow-hidden">
              <CardContent className="p-0 h-full">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3499.9!2d77.29!3d28.68!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDQwJzQ4LjAiTiA3N8KwMTcnMjQuMCJF!5e0!3m2!1sen!2sin!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: '500px' }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Janta Eating House Location"
                ></iframe>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Services Section */}
        <div className="max-w-4xl mx-auto">
          <Card className="bg-gradient-to-br from-orange-50 to-amber-50">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-6 text-center text-gray-900">
                {language === 'en' ? 'Our Services' : 'हमारी सेवाएं'}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {restaurantInfo.services.map((service, index) => (
                  <div key={index} className="text-center">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-3 shadow-md">
                      <span className="text-3xl">
                        {index === 0 ? '🍽️' : index === 1 ? '🚗' : '📦'}
                      </span>
                    </div>
                    <p className="font-semibold text-gray-900">
                      {language === 'en' ? service : restaurantInfo.servicesHi[index]}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Contact;