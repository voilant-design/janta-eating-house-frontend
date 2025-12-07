import React from 'react';
import { useLanguage } from '../components/LanguageContext';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Phone, MapPin, Truck, Store, Car } from 'lucide-react';
import { restaurantInfo } from '../mock';

const Order = () => {
  const { language } = useLanguage();

  const orderMethods = [
    {
      icon: Truck,
      title: 'Order on Swiggy',
      titleHi: 'स्विगी पर ऑर्डर करें',
      description: 'Get food delivered to your doorstep',
      descriptionHi: 'अपने घर पर खाना मंगवाएं',
      action: 'Order Now',
      actionHi: 'अभी ऑर्डर करें',
      link: restaurantInfo.swiggyUrl,
      color: 'orange'
    },
    {
      icon: Phone,
      title: 'Call for Takeaway',
      titleHi: 'टेकअवे के लिए कॉल करें',
      description: 'Order by phone and pick up in 15-20 minutes',
      descriptionHi: 'फोन पर ऑर्डर करें और 15-20 मिनट में ले जाएं',
      action: 'Call Now',
      actionHi: 'कॉल करें',
      link: `tel:${restaurantInfo.phone}`,
      color: 'green'
    },
    {
      icon: Car,
      title: 'Drive-Through',
      titleHi: 'ड्राइव-थ्रू',
      description: 'Quick pickup without leaving your car',
      descriptionHi: 'अपनी कार से बिना उतरे जल्दी पिकअप',
      action: 'Get Directions',
      actionHi: 'रास्ता देखें',
      link: `https://www.google.com/maps/search/?api=1&query=${restaurantInfo.mapCode}`,
      color: 'blue'
    },
    {
      icon: Store,
      title: 'Dine-In',
      titleHi: 'डाइन-इन',
      description: 'Visit us and enjoy fresh, hot meals',
      descriptionHi: 'हमारे यहां आएं और ताजा, गरम खाने का आनंद लें',
      action: 'View Location',
      actionHi: 'स्थान देखें',
      link: '/contact',
      color: 'purple'
    }
  ];

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 text-gray-900">
            {language === 'en' ? 'Order Now' : 'अभी ऑर्डर करें'}
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {language === 'en'
              ? 'Multiple ways to enjoy our delicious food'
              : 'हमारे स्वादिष्ट भोजन का आनंद लेने के कई तरीके'}
          </p>
        </div>

        {/* Order Methods */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-16">
          {orderMethods.map((method, index) => {
            const Icon = method.icon;
            const colorClasses = {
              orange: 'from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700',
              green: 'from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700',
              blue: 'from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700',
              purple: 'from-purple-500 to-violet-600 hover:from-purple-600 hover:to-violet-700'
            };

            return (
              <Card
                key={index}
                className="overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <CardContent className="p-8">
                  <div className="flex flex-col items-center text-center">
                    <div
                      className={`w-20 h-20 bg-gradient-to-br ${colorClasses[method.color]} rounded-full flex items-center justify-center mb-4 shadow-lg`}
                    >
                      <Icon className="w-10 h-10 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold mb-2 text-gray-900">
                      {language === 'en' ? method.title : method.titleHi}
                    </h3>
                    <p className="text-gray-600 mb-6">
                      {language === 'en' ? method.description : method.descriptionHi}
                    </p>
                    <a href={method.link} target={method.link.startsWith('http') ? '_blank' : '_self'} rel="noopener noreferrer" className="w-full">
                      <Button
                        size="lg"
                        className={`w-full bg-gradient-to-r ${colorClasses[method.color]} text-white shadow-lg`}
                      >
                        {language === 'en' ? method.action : method.actionHi}
                      </Button>
                    </a>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Contact Info Card */}
        <Card className="max-w-3xl mx-auto bg-gradient-to-br from-orange-50 to-amber-50">
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold mb-6 text-center text-gray-900">
              {language === 'en' ? 'Contact Information' : 'संपर्क जानकारी'}
            </h2>
            <div className="space-y-4">
              <div className="flex items-start space-x-4">
                <Phone className="w-6 h-6 text-orange-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-gray-900">
                    {language === 'en' ? 'Phone' : 'फोन'}
                  </p>
                  <a
                    href={`tel:${restaurantInfo.phone}`}
                    className="text-orange-600 hover:text-orange-700 font-medium"
                  >
                    {restaurantInfo.phone}
                  </a>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <MapPin className="w-6 h-6 text-orange-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-gray-900">
                    {language === 'en' ? 'Address' : 'पता'}
                  </p>
                  <p className="text-gray-700">
                    {language === 'en' ? restaurantInfo.address : restaurantInfo.addressHi}
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <Store className="w-6 h-6 text-orange-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-gray-900">
                    {language === 'en' ? 'Hours' : 'समय'}
                  </p>
                  <p className="text-gray-700">{language === 'en' ? restaurantInfo.hours : restaurantInfo.hoursHi}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Note */}
        <div className="mt-12 text-center">
          <p className="text-gray-600 text-sm">
            {language === 'en'
              ? '📞 For bulk orders or catering, please call us directly'
              : '📞 बल्क ऑर्डर या कैटरिंग के लिए, कृपया हमें सीधे कॉल करें'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Order;