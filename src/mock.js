// Mock data for Janta Eating House website

export const menuItems = {
  starters: [
    { id: 1, name: 'Paneer Tikka', nameHi: 'पनीर टिक्का', price: 120, description: 'Grilled cottage cheese with spices', descriptionHi: 'मसालेदार ग्रिल्ड पनीर', isPopular: true, dietary: 'veg' },
    { id: 2, name: 'Veg Pakora', nameHi: 'वेज पकौड़ा', price: 80, description: 'Crispy fried vegetable fritters', descriptionHi: 'कुरकुरे सब्जी के पकौड़े', dietary: 'veg' },
    { id: 3, name: 'Aloo Tikki', nameHi: 'आलू टिक्की', price: 60, description: 'Spiced potato patties', descriptionHi: 'मसालेदार आलू की टिक्की', dietary: 'veg' }
  ],
  mainCourse: [
    { id: 4, name: 'Dal Makhni', nameHi: 'दाल मखनी', price: 140, description: 'Creamy black lentils slow-cooked with butter', descriptionHi: 'मक्खन के साथ धीरे पकाई हुई काली दाल', isPopular: true, dietary: 'veg' },
    { id: 5, name: 'Kadhai Paneer', nameHi: 'कड़ाही पनीर', price: 160, description: 'Cottage cheese in spicy tomato gravy', descriptionHi: 'मसालेदार टमाटर की ग्रेवी में पनीर', isPopular: true, dietary: 'veg' },
    { id: 6, name: 'Shahi Paneer', nameHi: 'शाही पनीर', price: 180, description: 'Rich & creamy paneer curry', descriptionHi: 'मलाईदार पनीर करी', isPopular: true, dietary: 'veg' },
    { id: 7, name: 'Palak Paneer', nameHi: 'पालक पनीर', price: 150, description: 'Cottage cheese in spinach gravy', descriptionHi: 'पालक की ग्रेवी में पनीर', dietary: 'veg' },
    { id: 8, name: 'Mix Veg', nameHi: 'मिक्स वेज', price: 120, description: 'Seasonal vegetables in curry', descriptionHi: 'मसाले में मौसमी सब्जियां', dietary: 'veg' },
    { id: 9, name: 'Chana Masala', nameHi: 'छोले मसाला', price: 100, description: 'Spicy chickpea curry', descriptionHi: 'मसालेदार छोले', dietary: 'veg' }
  ],
  breads: [
    { id: 10, name: 'Butter Naan', nameHi: 'बटर नान', price: 40, description: 'Soft leavened bread with butter', descriptionHi: 'मक्खन के साथ नर्म नान', isPopular: true, dietary: 'veg' },
    { id: 11, name: 'Tandoori Roti', nameHi: 'तंदूरी रोटी', price: 25, description: 'Whole wheat bread from tandoor', descriptionHi: 'तंदूर की साबुत गेहूं की रोटी', dietary: 'veg' },
    { id: 12, name: 'Garlic Naan', nameHi: 'गार्लिक नान', price: 50, description: 'Naan topped with garlic', descriptionHi: 'लहसुन वाली नान', dietary: 'veg' },
    { id: 13, name: 'Paratha', nameHi: 'पराठा', price: 35, description: 'Layered flatbread', descriptionHi: 'परतदार रोटी', dietary: 'veg' },
    { id: 14, name: 'Stuffed Paratha', nameHi: 'स्टफ्ड पराठा', price: 60, description: 'Paratha with filling', descriptionHi: 'भरवां पराठा', dietary: 'veg' }
  ],
  thalis: [
    { id: 15, name: 'Special Thali', nameHi: 'स्पेशल थाली', price: 180, description: '2 curries, dal, rice, roti, salad, sweet', descriptionHi: '2 सब्जी, दाल, चावल, रोटी, सलाद, मिठाई', dietary: 'veg' },
    { id: 16, name: 'Mini Thali', nameHi: 'मिनी थाली', price: 120, description: '1 curry, dal, rice, 2 roti, salad', descriptionHi: '1 सब्जी, दाल, चावल, 2 रोटी, सलाद', dietary: 'veg' }
  ],
  beverages: [
    { id: 17, name: 'Sweet Lassi', nameHi: 'मीठी लस्सी', price: 50, description: 'Traditional yogurt drink', descriptionHi: 'पारंपरिक दही का पेय', dietary: 'veg' },
    { id: 18, name: 'Salted Lassi', nameHi: 'नमकीन लस्सी', price: 50, description: 'Savory yogurt drink', descriptionHi: 'नमकीन दही का पेय', dietary: 'veg' },
    { id: 19, name: 'Cold Drink', nameHi: 'कोल्ड ड्रिंक', price: 30, description: 'Chilled soft drink', descriptionHi: 'ठंडा पेय', dietary: 'veg' },
    { id: 20, name: 'Mineral Water', nameHi: 'मिनरल वॉटर', price: 20, description: 'Bottled water', descriptionHi: 'बोतलबंद पानी', dietary: 'veg' }
  ],
  desserts: [
    { id: 21, name: 'Gulab Jamun', nameHi: 'गुलाब जामुन', price: 60, description: 'Sweet milk dumplings (2 pcs)', descriptionHi: 'मीठे दूध के गोले (2 पीस)', dietary: 'veg' },
    { id: 22, name: 'Rasmalai', nameHi: 'रसमलाई', price: 80, description: 'Cottage cheese in sweet milk (2 pcs)', descriptionHi: 'मीठे दूध में पनीर (2 पीस)', dietary: 'veg' }
  ]
};

export const reviews = [
  {
    id: 1,
    name: 'Rajesh Kumar',
    nameHi: 'राजेश कुमार',
    rating: 5,
    text: 'Service is very good, food quality best at cheapest price.',
    textHi: 'सेवा बहुत अच्छी है, सबसे सस्ती कीमत पर बेहतरीन खाना।',
    date: '2024-01-15'
  },
  {
    id: 2,
    name: 'Priya Sharma',
    nameHi: 'प्रिया शर्मा',
    rating: 5,
    text: 'Awesome place for those who want tasty food — special paneer dishes.',
    textHi: 'स्वादिष्ट खाने के शौकीनों के लिए शानदार जगह — खास पनीर के व्यंजन।',
    date: '2024-01-10'
  },
  {
    id: 3,
    name: 'Amit Singh',
    nameHi: 'अमित सिंह',
    rating: 4,
    text: 'Good takeaway; only veg restaurant in Loni Road, Shahdara area.',
    textHi: 'अच्छा टेकअवे; लोनी रोड, शाहदरा क्षेत्र में एकमात्र शाकाहारी रेस्तरां।',
    date: '2024-01-05'
  },
  {
    id: 4,
    name: 'Sunita Devi',
    nameHi: 'सुनीता देवी',
    rating: 5,
    text: 'Dal Makhni is absolutely delicious! Best in the area.',
    textHi: 'दाल मखनी बिल्कुल स्वादिष्ट है! इलाके में सबसे अच्छी।',
    date: '2023-12-28'
  }
];

export const galleryImages = [
  {
    id: 1,
    url: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe',
    alt: 'Indian Food Spread',
    altHi: 'भारतीय भोजन'
  },
  {
    id: 2,
    url: 'https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg',
    alt: 'Curry with Naan',
    altHi: 'नान के साथ करी'
  },
  {
    id: 3,
    url: 'https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg',
    alt: 'Indian Meal Platter',
    altHi: 'भारतीय भोजन की थाली'
  },
  {
    id: 4,
    url: 'https://images.unsplash.com/photo-1697155406014-04dc649b0953',
    alt: 'Fresh Butter Naan',
    altHi: 'ताजा बटर नान'
  },
  {
    id: 5,
    url: 'https://images.unsplash.com/photo-1708793873401-e8c6c153b76a',
    alt: 'Paneer Curry',
    altHi: 'पनीर करी'
  },
  {
    id: 6,
    url: 'https://images.unsplash.com/photo-1589647363585-f4a7d3877b10',
    alt: 'Palak Paneer',
    altHi: 'पालक पनीर'
  }
];

export const bookings = [];

export const restaurantInfo = {
  name: 'Janta Eating House LLP',
  nameHi: 'जनता ईटिंग हाउस एलएलपी',
  phone: '099990 09393',
  address: '1, 2843, Loni Rd, Ram Nagar Extension, Ram Nagar, Shahdara, Delhi, 110032',
  addressHi: '1, 2843, लोनी रोड, राम नगर एक्सटेंशन, राम नगर, शाहदरा, दिल्ली, 110032',
  rating: 4.1,
  reviewCount: 3632,
  priceRange: '₹1–200',
  cuisine: 'North Indian',
  cuisineHi: 'उत्तर भारतीय',
  hours: 'Open · Closes 4 pm · Reopens 6 pm',
  hoursHi: 'खुला · शाम 4 बजे बंद · शाम 6 बजे फिर खुलता है',
  services: ['Dine-in', 'Drive-through', 'No-contact delivery'],
  servicesHi: ['डाइन-इन', 'ड्राइव-थ्रू', 'नो-कॉन्टैक्ट डिलीवरी'],
  mapCode: 'M7JR+VX Delhi',
  swiggyUrl: '#order-swiggy'
};