import React, { useState } from 'react';
import { useLanguage } from '../components/LanguageContext';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { menuItems } from '../mock';
import { Sparkles } from 'lucide-react';

const Menu = () => {
  const { language } = useLanguage();
  const [activeTab, setActiveTab] = useState('all');

  const categories = [
    { id: 'all', label: 'All', labelHi: 'सभी', items: Object.values(menuItems).flat() },
    { id: 'starters', label: 'Starters', labelHi: 'शुरुआती व्यंजन', items: menuItems.starters },
    { id: 'mainCourse', label: 'Main Course', labelHi: 'मुख्य व्यंजन', items: menuItems.mainCourse },
    { id: 'breads', label: 'Breads', labelHi: 'रोटी', items: menuItems.breads },
    { id: 'thalis', label: 'Thalis', labelHi: 'थाली', items: menuItems.thalis },
    { id: 'beverages', label: 'Beverages', labelHi: 'पेय', items: menuItems.beverages },
    { id: 'desserts', label: 'Desserts', labelHi: 'मिठाई', items: menuItems.desserts }
  ];

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 text-gray-900">
            {language === 'en' ? 'Our Menu' : 'हमारा मेन्यू'}
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {language === 'en'
              ? 'Authentic North Indian cuisine made with love and tradition'
              : 'प्यार और परंपरा के साथ बनाया गया प्रामाणिक उत्तर भारतीय भोजन'}
          </p>
        </div>

        {/* Menu Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <div className="mb-8 overflow-x-auto">
            <TabsList className="inline-flex w-auto bg-orange-50 p-2 rounded-lg">
              {categories.map((category) => (
                <TabsTrigger
                  key={category.id}
                  value={category.id}
                  className="data-[state=active]:bg-orange-600 data-[state=active]:text-white px-6 py-2 rounded-lg transition-all"
                >
                  {language === 'en' ? category.label : category.labelHi}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {categories.map((category) => (
            <TabsContent key={category.id} value={category.id} className="mt-0">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.items.map((item) => (
                  <Card
                    key={item.id}
                    className="overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-2 border-transparent hover:border-orange-200"
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-bold text-lg text-gray-900">
                              {language === 'en' ? item.name : item.nameHi}
                            </h3>
                            {item.isPopular && (
                              <Badge className="bg-orange-500 text-white flex items-center gap-1 text-xs">
                                <Sparkles className="w-3 h-3" />
                                {language === 'en' ? 'Popular' : 'लोकप्रिय'}
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm text-gray-600 leading-relaxed">
                            {language === 'en' ? item.description : item.descriptionHi}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                        <span className="text-2xl font-bold text-orange-600">₹{item.price}</span>
                        <Badge variant="outline" className="text-green-600 border-green-600">
                          🌱 Veg
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>

        {/* Note */}
        <div className="mt-12 p-6 bg-orange-50 rounded-lg text-center">
          <p className="text-gray-700">
            {language === 'en'
              ? '📞 Call us for custom orders or catering services: '
              : '📞 कस्टम ऑर्डर या कैटरिंग सेवाओं के लिए हमें कॉल करें: '}
            <a
              href="tel:09999009393"
              className="font-bold text-orange-600 hover:text-orange-700 transition-colors"
            >
              099990 09393
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Menu;