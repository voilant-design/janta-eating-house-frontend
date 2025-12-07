import React from 'react';
import { useLanguage } from '../components/LanguageContext';
import { Card, CardContent } from '../components/ui/card';
import { Star, Heart, Users, Award } from 'lucide-react';
import { restaurantInfo, reviews } from '../mock';

const About = () => {
  const { language } = useLanguage();

  const highlights = [
    {
      icon: Heart,
      title: 'Community Focused',
      titleHi: 'समुदाय केंद्रित',
      description: 'Serving Shahdara with love since 1985',
      descriptionHi: '1985 से प्यार से शाहदरा की सेवा'
    },
    {
      icon: Award,
      title: 'Quality Food',
      titleHi: 'गुणवत्ता भोजन',
      description: 'Best quality at the most affordable prices',
      descriptionHi: 'सबसे किफ़ायती कीमत पर बेहतरीन गुणवत्ता'
    },
    {
      icon: Users,
      title: 'Family Friendly',
      titleHi: 'पारिवारिक वातावरण',
      description: 'Warm atmosphere for all generations',
      descriptionHi: 'सभी पीढ़ियों के लिए गर्म माहौल'
    },
    {
      icon: Star,
      title: '4.1 Star Rating',
      titleHi: '4.1 स्टार रेटिंग',
      description: 'Trusted by 3,600+ happy customers',
      descriptionHi: '3,600+ खुश ग्राहकों द्वारा भरोसा'
    }
  ];

  return (
    <div className="min-h-screen pt-24 pb-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-orange-50 to-amber-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-gray-900">
              {language === 'en' ? 'About Us' : 'हमारे बारे में'}
            </h1>
            <p className="text-xl text-gray-700 leading-relaxed">
              {language === 'en'
                ? 'A story of tradition, quality, and community service since 1985'
                : '1985 से परंपरा, गुणवत्ता और समुदाय सेवा की कहानी'}
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <div className="aspect-square bg-gradient-to-br from-orange-100 to-amber-100 rounded-2xl flex items-center justify-center text-9xl">
                  🍛
                </div>
              </div>
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">
                  {language === 'en' ? 'Our Story' : 'हमारी कहानी'}
                </h2>
                <div className="space-y-4 text-gray-700 leading-relaxed">
                  <p>
                    {language === 'en'
                      ? 'Established in 1985, Janta Eating House LLP has been a beloved fixture in the Shahdara community for over three decades. What started as a small family restaurant has grown into one of the most trusted names for authentic North Indian vegetarian cuisine in East Delhi.'
                      : '1985 में स्थापित, जनता ईटिंग हाउस एलएलपी तीन दशकों से शाहदरा समुदाय का प्रिय रेस्तरां रहा है। जो एक छोटे पारिवारिक रेस्तरां के रूप में शुरू हुआ था, वह अब पूर्वी दिल्ली में प्रामाणिक उत्तर भारतीय शाकाहारी भोजन के लिए सबसे भरोसेमंद नामों में से एक बन गया है।'}
                  </p>
                  <p>
                    {language === 'en'
                      ? "Our commitment has always been simple: serve honest, home-style North Indian food at prices that everyone can afford. From our signature Dal Makhni to our famous Kadhai Paneer, every dish is prepared with the same care and quality that has made us a local favorite."
                      : 'हमारी प्रतिबद्धता हमेशा से सरल रही है: ऐसी कीमतों पर घर जैसा उत्तर भारतीय भोजन परोसें जिसे हर कोई वहन कर सके। हमारी विशेष दाल मखनी से लेकर हमारे प्रसिद्ध कड़ाही पनीर तक, हर व्यंजन उसी देखभाल और गुणवत्ता के साथ तैयार किया जाता है जिसने हमें स्थानीय पसंदीदा बनाया है।'}
                  </p>
                  <p>
                    {language === 'en'
                      ? "Today, we're proud to serve thousands of customers with the same dedication and values that our founders instilled. Whether you're dining in, getting takeaway, or ordering through Swiggy, you'll taste the difference that four decades of experience makes."
                      : 'आज, हम हजारों ग्राहकों को उसी समर्पण और मूल्यों के साथ सेवा प्रदान करने में गर्व महसूस करते हैं जो हमारे संस्थापकों ने दिए थे। चाहे आप डाइन-इन कर रहे हों, टेकअवे ले रहे हों, या स्विगी के माध्यम से ऑर्डर कर रहे हों, आपको चार दशकों के अनुभव का अंतर दिखाई देगा।'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-20 bg-gradient-to-br from-orange-50 to-amber-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
            {language === 'en' ? 'Why Choose Us' : 'हमें क्यों चुनें'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {highlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <Card key={index} className="bg-white hover:shadow-lg transition-shadow">
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-8 h-8 text-orange-600" />
                    </div>
                    <h3 className="font-bold text-lg mb-2 text-gray-900">
                      {language === 'en' ? item.title : item.titleHi}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {language === 'en' ? item.description : item.descriptionHi}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
            {language === 'en' ? 'Customer Reviews' : 'ग्राहक समीक्षाएं'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {reviews.map((review) => (
              <Card key={review.id} className="bg-white border-2 border-gray-100 hover:border-orange-200 transition-colors">
                <CardContent className="p-6">
                  <div className="flex text-orange-500 mb-3">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-sm text-gray-700 mb-4 leading-relaxed">
                    "{language === 'en' ? review.text : review.textHi}"
                  </p>
                  <p className="font-semibold text-gray-900 text-sm">
                    {language === 'en' ? review.name : review.nameHi}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;