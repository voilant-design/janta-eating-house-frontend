import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../components/LanguageContext';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Phone, MapPin, Star, Utensils, Truck, Clock } from 'lucide-react';
import { restaurantInfo, menuItems, reviews } from '../mock';

const Home = () => {
  const { language } = useLanguage();

  const signatureDishes = [
    menuItems.mainCourse.find((item) => item.name === 'Dal Makhni'),
    menuItems.mainCourse.find((item) => item.name === 'Kadhai Paneer'),
    menuItems.breads.find((item) => item.name === 'Butter Naan'),
    menuItems.mainCourse.find((item) => item.name === 'Shahi Paneer')
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section
        className="relative min-h-[90vh] flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1585937421612-70a008356fbe)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70"></div>
        <div className="relative z-10 container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              {language === 'en' ? (
                <>
                  Honest North Indian <br />
                  <span className="text-orange-400">Flavour, Tiny Prices</span>
                </>
              ) : (
                <>
                  सच्चा उत्तर भारतीय <br />
                  <span className="text-orange-400">स्वाद, कम दाम</span>
                </>
              )}
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-8">
              {language === 'en'
                ? 'Home-style Dal Makhni, Kadhai Paneer & buttery naans — loved in Shahdara'
                : 'घर जैसा स्वाद — दाल मखनी, कड़ाही पनीर और बटर नान'}
            </p>

            {/* Rating Badge */}
            <div className="inline-flex items-center space-x-2 bg-white/95 backdrop-blur-sm px-6 py-3 rounded-full mb-8">
              <div className="flex text-orange-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <span className="font-semibold text-gray-900">
                {restaurantInfo.rating} · {restaurantInfo.reviewCount.toLocaleString()}{' '}
                {language === 'en' ? 'reviews' : 'समीक्षाएं'}
              </span>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/order">
                <Button size="lg" className="bg-orange-600 hover:bg-orange-700 text-white text-lg px-8 py-6">
                  {language === 'en' ? '🛒 Order on Swiggy' : '🛒 ऑर्डर करें'}
                </Button>
              </Link>
              <a href={`tel:${restaurantInfo.phone}`}>
                <Button size="lg" variant="outline" className="bg-white/95 backdrop-blur-sm hover:bg-white text-lg px-8 py-6">
                  <Phone className="w-5 h-5 mr-2" />
                  {language === 'en' ? 'Call Now' : 'कॉल करें'}
                </Button>
              </a>
              <Link to="/reservation">
                <Button size="lg" variant="outline" className="bg-white/95 backdrop-blur-sm hover:bg-white text-lg px-8 py-6">
                  {language === 'en' ? 'Book a Table' : 'टेबल बुक करें'}
                </Button>
              </Link>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${restaurantInfo.mapCode}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button size="lg" variant="outline" className="bg-white/95 backdrop-blur-sm hover:bg-white text-lg px-8 py-6">
                  <MapPin className="w-5 h-5 mr-2" />
                  {language === 'en' ? 'Directions' : 'रास्ता देखें'}
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Info Strip */}
      <section className="bg-gradient-to-r from-orange-50 to-amber-50 py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl mb-2">🍽️</div>
              <p className="text-sm text-gray-600">
                {language === 'en' ? 'Price Range' : 'कीमत सीमा'}
              </p>
              <p className="font-semibold text-orange-600">{restaurantInfo.priceRange}</p>
            </div>
            <div>
              <div className="text-3xl mb-2">🍛</div>
              <p className="text-sm text-gray-600">
                {language === 'en' ? 'Cuisine' : 'पकवान'}
              </p>
              <p className="font-semibold text-orange-600">
                {language === 'en' ? restaurantInfo.cuisine : restaurantInfo.cuisineHi}
              </p>
            </div>
            <div>
              <div className="text-3xl mb-2">⏰</div>
              <p className="text-sm text-gray-600">
                {language === 'en' ? 'Hours' : 'समय'}
              </p>
              <p className="font-semibold text-green-600">
                {language === 'en' ? 'Open Now' : 'खुला है'}
              </p>
            </div>
            <div>
              <div className="text-3xl mb-2">🚗</div>
              <p className="text-sm text-gray-600">
                {language === 'en' ? 'Services' : 'सेवाएं'}
              </p>
              <p className="font-semibold text-orange-600">
                {language === 'en' ? 'Dine-in · Delivery' : 'डाइन-इन · डिलीवरी'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Signature Dishes */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
              {language === 'en' ? 'Signature Dishes' : 'विशेष व्यंजन'}
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {language === 'en'
                ? 'Try our most loved dishes that keep customers coming back'
                : 'हमारे सबसे लोकप्रिय व्यंजन जो ग्राहकों को बार-बार खींचते हैं'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {signatureDishes.map((dish) => (
              <Card
                key={dish.id}
                className="overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="aspect-square bg-gradient-to-br from-orange-100 to-amber-100 flex items-center justify-center text-6xl">
                  🍛
                </div>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-bold text-lg">
                      {language === 'en' ? dish.name : dish.nameHi}
                    </h3>
                    <span className="text-orange-600 font-bold">₹{dish.price}</span>
                  </div>
                  <p className="text-sm text-gray-600">
                    {language === 'en' ? dish.description : dish.descriptionHi}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/menu">
              <Button size="lg" className="bg-orange-600 hover:bg-orange-700 text-white">
                {language === 'en' ? 'View Full Menu' : 'पूरा मेन्यू देखें'}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-20 bg-gradient-to-br from-orange-50 to-amber-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
              {language === 'en' ? 'What Our Customers Say' : 'ग्राहक क्या कहते हैं'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {reviews.slice(0, 3).map((review) => (
              <Card key={review.id} className="bg-white hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex text-orange-500 mb-3">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-4 leading-relaxed">
                    "{language === 'en' ? review.text : review.textHi}"
                  </p>
                  <p className="font-semibold text-gray-900">
                    {language === 'en' ? review.name : review.nameHi}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
              {language === 'en' ? 'Visit Us' : 'हमसे मिलें'}
            </h2>
            <p className="text-lg text-gray-600">
              {language === 'en' ? restaurantInfo.address : restaurantInfo.addressHi}
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="aspect-video bg-gray-200 rounded-lg overflow-hidden shadow-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3499.9!2d77.29!3d28.68!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDQwJzQ4LjAiTiA3N8KwMTcnMjQuMCJF!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Janta Eating House Location"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;