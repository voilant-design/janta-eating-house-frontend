import React, { useState } from 'react';
import { useLanguage } from '../components/LanguageContext';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { useToast } from '../hooks/use-toast';
import { Calendar, Clock, Users, Phone, User } from 'lucide-react';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Reservation = () => {
  const { language } = useLanguage();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    time: '',
    guests: '2'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Mock submission - will be replaced with API call
    setTimeout(() => {
      bookings.push({
        id: Date.now(),
        ...formData,
        status: 'pending'
      });

      toast({
        title: language === 'en' ? 'Booking Confirmed!' : 'बुकिंग कन्फर्म!',
        description:
          language === 'en'
            ? "We'll call you shortly to confirm your reservation."
            : 'हम आपकी बुकिंग कन्फर्म करने के लिए जल्द ही कॉल करेंगे।'
      });

      setFormData({
        name: '',
        phone: '',
        date: '',
        time: '',
        guests: '2'
      });
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 text-gray-900">
            {language === 'en' ? 'Book a Table' : 'टेबल बुक करें'}
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {language === 'en'
              ? 'Reserve your table and enjoy a delightful dining experience'
              : 'अपनी टेबल बुक करें और भोजन के आनंदमय अनुभव का आनंद लें'}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Booking Form */}
          <Card className="shadow-xl">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-6 text-gray-900">
                {language === 'en' ? 'Reservation Details' : 'बुकिंग विवरण'}
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="name" className="flex items-center space-x-2 mb-2">
                    <User className="w-4 h-4 text-orange-600" />
                    <span>{language === 'en' ? 'Full Name' : 'पूरा नाम'}</span>
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder={language === 'en' ? 'Enter your name' : 'अपना नाम दर्ज करें'}
                    required
                    className="w-full"
                  />
                </div>

                <div>
                  <Label htmlFor="phone" className="flex items-center space-x-2 mb-2">
                    <Phone className="w-4 h-4 text-orange-600" />
                    <span>{language === 'en' ? 'Phone Number' : 'फोन नंबर'}</span>
                  </Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder={language === 'en' ? 'Enter your phone' : 'अपना फोन दर्ज करें'}
                    required
                    className="w-full"
                  />
                </div>

                <div>
                  <Label htmlFor="date" className="flex items-center space-x-2 mb-2">
                    <Calendar className="w-4 h-4 text-orange-600" />
                    <span>{language === 'en' ? 'Date' : 'तारीख'}</span>
                  </Label>
                  <Input
                    id="date"
                    name="date"
                    type="date"
                    value={formData.date}
                    onChange={handleChange}
                    min={new Date().toISOString().split('T')[0]}
                    required
                    className="w-full"
                  />
                </div>

                <div>
                  <Label htmlFor="time" className="flex items-center space-x-2 mb-2">
                    <Clock className="w-4 h-4 text-orange-600" />
                    <span>{language === 'en' ? 'Time' : 'समय'}</span>
                  </Label>
                  <Input
                    id="time"
                    name="time"
                    type="time"
                    value={formData.time}
                    onChange={handleChange}
                    required
                    className="w-full"
                  />
                </div>

                <div>
                  <Label htmlFor="guests" className="flex items-center space-x-2 mb-2">
                    <Users className="w-4 h-4 text-orange-600" />
                    <span>{language === 'en' ? 'Number of Guests' : 'अतिथियों की संख्या'}</span>
                  </Label>
                  <select
                    id="guests"
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                    required
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                      <option key={num} value={num}>
                        {num} {language === 'en' ? (num === 1 ? 'Guest' : 'Guests') : 'अतिथि'}
                      </option>
                    ))}
                  </select>
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-orange-600 hover:bg-orange-700 text-white"
                  disabled={isSubmitting}
                >
                  {isSubmitting
                    ? language === 'en'
                      ? 'Booking...'
                      : 'बुक हो रहा है...'
                    : language === 'en'
                    ? 'Confirm Booking'
                    : 'बुकिंग कन्फर्म करें'}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Info Section */}
          <div className="space-y-6">
            <Card className="bg-gradient-to-br from-orange-50 to-amber-50">
              <CardContent className="p-8">
                <h3 className="text-xl font-bold mb-4 text-gray-900">
                  {language === 'en' ? 'Important Information' : 'महत्वपूर्ण जानकारी'}
                </h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start space-x-2">
                    <span className="text-orange-600 font-bold">•</span>
                    <span>
                      {language === 'en'
                        ? 'Reservations are confirmed via phone call'
                        : 'बुकिंग फोन कॉल द्वारा कन्फर्म की जाती है'}
                    </span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-orange-600 font-bold">•</span>
                    <span>
                      {language === 'en'
                        ? 'Please arrive 10 minutes before your booking time'
                        : 'कृपया अपने बुकिंग समय से 10 मिनट पहले पहुंचें'}
                    </span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-orange-600 font-bold">•</span>
                    <span>
                      {language === 'en'
                        ? 'For groups of 10+, please call us directly'
                        : '10+ सदस्यों के समूह के लिए, कृपया हमें सीधे कॉल करें'}
                    </span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-orange-600 font-bold">•</span>
                    <span>
                      {language === 'en'
                        ? 'Reservation held for 15 minutes after booking time'
                        : 'बुकिंग समय के 15 मिनट बाद तक आरक्षित रहेगा'}
                    </span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8">
                <h3 className="text-xl font-bold mb-4 text-gray-900">
                  {language === 'en' ? 'Opening Hours' : 'खुलने का समय'}
                </h3>
                <div className="space-y-3 text-gray-700">
                  <div className="flex justify-between items-center pb-3 border-b border-gray-100">
                    <span className="font-semibold">
                      {language === 'en' ? 'Monday - Sunday' : 'सोमवार - रविवार'}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>{language === 'en' ? 'Morning' : 'सुबह'}</span>
                    <span className="font-semibold text-orange-600">6:00 AM - 4:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>{language === 'en' ? 'Evening' : 'शाम'}</span>
                    <span className="font-semibold text-orange-600">6:00 PM - 11:00 PM</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-orange-600 text-white">
              <CardContent className="p-8 text-center">
                <Phone className="w-12 h-12 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">
                  {language === 'en' ? 'Need Help?' : 'सहायता चाहिए?'}
                </h3>
                <p className="mb-4">
                  {language === 'en'
                    ? 'Call us directly for instant booking'
                    : 'तुरंत बुकिंग के लिए हमें सीधे कॉल करें'}
                </p>
                <a href="tel:09999009393">
                  <Button size="lg" variant="secondary" className="bg-white text-orange-600 hover:bg-gray-100">
                    099990 09393
                  </Button>
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reservation;