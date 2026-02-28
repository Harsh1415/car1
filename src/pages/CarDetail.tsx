import { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';

// Sample car data (in real app, this would come from API)
const allCars = [
  {
    id: 1,
    name: 'BMW 5 Series',
    make: 'BMW',
    model: '5 Series',
    year: 2022,
    price: 4500000,
    mileage: '15,000 km',
    fuel: 'Petrol',
    transmission: 'Automatic',
    engine: '2.0L Turbocharged 4-Cylinder',
    power: '248 HP',
    torque: '350 Nm',
    seating: '5 Seats',
    color: 'Alpine White',
    bodyType: 'Sedan',
    driveType: 'Rear-Wheel Drive',
    owners: '1st Owner',
    insurance: 'Comprehensive (Valid till Dec 2025)',
    registration: 'MH-01',
    description: 'This stunning BMW 5 Series combines luxury, performance, and cutting-edge technology. Meticulously maintained with full service history, this vehicle offers an exceptional driving experience with its powerful turbocharged engine and refined interior.',
    features: ['Sunroof', 'Leather Seats', 'Navigation', 'Parking Sensors', 'Cruise Control', 'Bluetooth', 'Apple CarPlay', 'Heated Seats'],
    images: [
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1520050206757-d534efa4e80d?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?w=800&h=600&fit=crop',
    ],
  },
  {
    id: 2,
    name: 'Mercedes-Benz C-Class',
    make: 'Mercedes-Benz',
    model: 'C-Class',
    year: 2021,
    price: 4200000,
    mileage: '22,000 km',
    fuel: 'Diesel',
    transmission: 'Automatic',
    engine: '2.0L Diesel 4-Cylinder',
    power: '194 HP',
    torque: '400 Nm',
    seating: '5 Seats',
    color: 'Obsidian Black',
    bodyType: 'Sedan',
    driveType: 'Rear-Wheel Drive',
    owners: '1st Owner',
    insurance: 'Comprehensive (Valid till Aug 2025)',
    registration: 'DL-02',
    description: 'Experience the pinnacle of German engineering with this Mercedes-Benz C-Class. Featuring a refined diesel engine for excellent fuel efficiency and the luxurious interior Mercedes is known for.',
    features: ['Panoramic Sunroof', 'Leather Seats', 'MBUX System', 'Parking Assist', 'Adaptive Cruise', 'Bluetooth', 'Wireless Charging', 'Ambient Lighting'],
    images: [
      'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1616422285623-13ff0162193c?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&h=600&fit=crop',
    ],
  },
  {
    id: 3,
    name: 'Audi A6',
    make: 'Audi',
    model: 'A6',
    year: 2023,
    price: 5200000,
    mileage: '8,000 km',
    fuel: 'Petrol',
    transmission: 'Automatic',
    engine: '2.0L TFSI 4-Cylinder',
    power: '245 HP',
    torque: '370 Nm',
    seating: '5 Seats',
    color: 'Mythos Black',
    bodyType: 'Sedan',
    driveType: 'Quattro AWD',
    owners: '1st Owner',
    insurance: 'Comprehensive (Valid till Mar 2026)',
    registration: 'KA-01',
    description: 'Nearly new Audi A6 with Quattro all-wheel drive. This executive sedan offers the perfect blend of comfort, technology, and performance with minimal mileage.',
    features: ['Virtual Cockpit', 'Matrix LED', 'Leather Seats', 'Bang & Olufsen Audio', 'Adaptive Air Suspension', 'Head-Up Display', 'Night Vision', '360° Camera'],
    images: [
      'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&h=600&fit=crop',
    ],
  },
  {
    id: 4,
    name: 'Honda Civic',
    make: 'Honda',
    model: 'Civic',
    year: 2022,
    price: 2800000,
    mileage: '18,000 km',
    fuel: 'Petrol',
    transmission: 'CVT',
    engine: '1.5L Turbocharged 4-Cylinder',
    power: '180 HP',
    torque: '240 Nm',
    seating: '5 Seats',
    color: 'Platinum White',
    bodyType: 'Sedan',
    driveType: 'Front-Wheel Drive',
    owners: '1st Owner',
    insurance: 'Comprehensive (Valid till Oct 2025)',
    registration: 'TN-01',
    description: 'The all-new Honda Civic brings sporty styling and excellent fuel efficiency. Honda Sensing suite of safety features included.',
    features: ['Honda Sensing', 'Sunroof', 'Leather Seats', 'Apple CarPlay', 'Android Auto', 'Lane Keep Assist', 'Adaptive Cruise', 'Wireless Charging'],
    images: [
      'https://images.unsplash.com/photo-1590362891991-f776e747a588?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1606611013016-969c19ba27bb?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=800&h=600&fit=crop',
    ],
  },
  {
    id: 5,
    name: 'Toyota Camry',
    make: 'Toyota',
    model: 'Camry',
    year: 2021,
    price: 3200000,
    mileage: '28,000 km',
    fuel: 'Hybrid',
    transmission: 'Automatic',
    engine: '2.5L Hybrid 4-Cylinder',
    power: '208 HP',
    torque: '221 Nm',
    seating: '5 Seats',
    color: 'Emotional Red',
    bodyType: 'Sedan',
    driveType: 'Front-Wheel Drive',
    owners: '1st Owner',
    insurance: 'Comprehensive (Valid till Jul 2025)',
    registration: 'MH-02',
    description: 'Toyota Camry Hybrid offers exceptional fuel efficiency without compromising on comfort or performance. Renowned Toyota reliability included.',
    features: ['JBL Audio', 'Sunroof', 'Leather Seats', 'Toyota Safety Sense', 'Wireless Charging', 'Head-Up Display', 'Ventilated Seats', 'Power Trunk'],
    images: [
      'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1550355291-bbee04a92027?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&h=600&fit=crop',
    ],
  },
  {
    id: 6,
    name: 'Lexus ES',
    make: 'Lexus',
    model: 'ES',
    year: 2023,
    price: 5800000,
    mileage: '5,000 km',
    fuel: 'Hybrid',
    transmission: 'Automatic',
    engine: '2.5L Hybrid 4-Cylinder',
    power: '215 HP',
    torque: '221 Nm',
    seating: '5 Seats',
    color: 'Sonic Chrome',
    bodyType: 'Sedan',
    driveType: 'Front-Wheel Drive',
    owners: '1st Owner',
    insurance: 'Comprehensive (Valid till May 2026)',
    registration: 'DL-01',
    description: 'The epitome of Japanese luxury. This nearly-new Lexus ES Hybrid combines whisper-quiet operation with Lexus renowned build quality.',
    features: ['Mark Levinson Audio', 'Panoramic Sunroof', 'Semi-Aniline Leather', 'Lexus Safety System+', '12.3" Display', 'Climate Concierge', 'Power Rear Seats', 'Rear Entertainment'],
    images: [
      'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=800&h=600&fit=crop',
    ],
  },
];

export default function CarDetail() {
  const { id } = useParams();
  const carId = parseInt(id || '1');
  
  // Find the car or default to first car
  const car = allCars.find(c => c.id === carId) || allCars[0];
  
  // Image gallery state
  const [selectedImage, setSelectedImage] = useState(0);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);
  
  // EMI Calculator state
  const [loanAmount, setLoanAmount] = useState(Math.round(car.price * 0.8));
  const [tenure, setTenure] = useState(60);
  const [interestRate, setInterestRate] = useState(8.5);
  
  // Form state
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    preferredDate: '',
    message: '',
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  
  // Calculate EMI
  const emi = useMemo(() => {
    const principal = loanAmount;
    const monthlyRate = interestRate / 12 / 100;
    const months = tenure;
    
    if (monthlyRate === 0) return principal / months;
    
    const emi = (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) / 
                (Math.pow(1 + monthlyRate, months) - 1);
    return Math.round(emi);
  }, [loanAmount, tenure, interestRate]);
  
  const totalPayment = emi * tenure;
  const totalInterest = totalPayment - loanAmount;
  
  // Format currency
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(value);
  };
  
  // Image swipe handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };
  
  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };
  
  const handleTouchEnd = () => {
    if (touchStart - touchEnd > 75) {
      // Swipe left
      setSelectedImage(prev => (prev + 1) % car.images.length);
    }
    if (touchStart - touchEnd < -75) {
      // Swipe right
      setSelectedImage(prev => (prev - 1 + car.images.length) % car.images.length);
    }
  };
  
  // Form handlers
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 3000);
    setFormData({ fullName: '', phone: '', preferredDate: '', message: '' });
  };
  
  // Get recommended cars (different from current car)
  const recommendedCars = allCars.filter(c => c.id !== car.id).slice(0, 3);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-navy-900 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center space-x-2 text-sm">
            <Link to="/" className="text-gray-400 hover:text-white transition-colors">Home</Link>
            <span className="text-gray-600">/</span>
            <Link to="/cars" className="text-gray-400 hover:text-white transition-colors">Cars</Link>
            <span className="text-gray-600">/</span>
            <span className="text-gold-500">{car.name}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Image Gallery & Specs */}
          <div className="lg:col-span-2 space-y-8">
            {/* Image Gallery */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              {/* Main Image */}
              <div 
                className="relative aspect-[16/10] overflow-hidden"
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
              >
                <img
                  src={car.images[selectedImage]}
                  alt={`${car.name} - Image ${selectedImage + 1}`}
                  className="w-full h-full object-cover transition-transform duration-500"
                />
                
                {/* Image Navigation Arrows */}
                <button
                  onClick={() => setSelectedImage(prev => (prev - 1 + car.images.length) % car.images.length)}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-lg transition-all"
                >
                  <svg className="w-5 h-5 text-navy-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button
                  onClick={() => setSelectedImage(prev => (prev + 1) % car.images.length)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-lg transition-all"
                >
                  <svg className="w-5 h-5 text-navy-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
                
                {/* Image Counter */}
                <div className="absolute bottom-4 right-4 bg-navy-900/80 text-white px-3 py-1 rounded-full text-sm">
                  {selectedImage + 1} / {car.images.length}
                </div>
                
                {/* Swipe Hint (Mobile) */}
                <div className="absolute bottom-4 left-4 bg-navy-900/80 text-white px-3 py-1 rounded-full text-sm lg:hidden">
                  ← Swipe →
                </div>
              </div>
              
              {/* Thumbnails */}
              <div className="p-4 bg-gray-50">
                <div className="flex gap-3 overflow-x-auto pb-2">
                  {car.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`flex-shrink-0 w-20 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                        selectedImage === index 
                          ? 'border-gold-500 ring-2 ring-gold-500/30' 
                          : 'border-transparent hover:border-navy-300'
                      }`}
                    >
                      <img
                        src={image}
                        alt={`Thumbnail ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Car Title & Price (Mobile) */}
            <div className="lg:hidden bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-start justify-between">
                <div>
                  <h1 className="text-2xl font-bold text-navy-900">{car.name}</h1>
                  <p className="text-gray-600">{car.year} • {car.mileage}</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-gold-600">{formatCurrency(car.price)}</p>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-navy-900 mb-4">About This Car</h2>
              <p className="text-gray-600 leading-relaxed">{car.description}</p>
            </div>

            {/* Specifications Table */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-navy-900 mb-6">Specifications</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { label: 'Make', value: car.make, icon: '🏭' },
                  { label: 'Model', value: car.model, icon: '📋' },
                  { label: 'Year', value: car.year, icon: '📅' },
                  { label: 'Mileage', value: car.mileage, icon: '🛣️' },
                  { label: 'Fuel Type', value: car.fuel, icon: '⛽' },
                  { label: 'Transmission', value: car.transmission, icon: '⚙️' },
                  { label: 'Engine', value: car.engine, icon: '🔧' },
                  { label: 'Power', value: car.power, icon: '💪' },
                  { label: 'Torque', value: car.torque, icon: '🔄' },
                  { label: 'Body Type', value: car.bodyType, icon: '🚗' },
                  { label: 'Drive Type', value: car.driveType, icon: '🛞' },
                  { label: 'Seating', value: car.seating, icon: '💺' },
                  { label: 'Color', value: car.color, icon: '🎨' },
                  { label: 'Ownership', value: car.owners, icon: '👤' },
                  { label: 'Registration', value: car.registration, icon: '📍' },
                  { label: 'Insurance', value: car.insurance, icon: '🛡️' },
                ].map((spec, index) => (
                  <div 
                    key={index}
                    className="flex items-center p-3 bg-gray-50 rounded-lg hover:bg-navy-50 transition-colors"
                  >
                    <span className="text-xl mr-3">{spec.icon}</span>
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-wide">{spec.label}</p>
                      <p className="text-navy-900 font-medium">{spec.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Features */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-navy-900 mb-6">Features & Amenities</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {car.features.map((feature, index) => (
                  <div 
                    key={index}
                    className="flex items-center p-3 bg-navy-50 rounded-lg"
                  >
                    <svg className="w-5 h-5 text-gold-500 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-sm text-navy-800">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Price, EMI Calculator, Form */}
          <div className="space-y-6">
            {/* Price Card (Desktop) */}
            <div className="hidden lg:block bg-white rounded-2xl shadow-lg p-6 sticky top-24">
              <div className="mb-6">
                <h1 className="text-2xl font-bold text-navy-900">{car.name}</h1>
                <p className="text-gray-600 mt-1">{car.year} • {car.mileage} • {car.fuel}</p>
                <p className="text-3xl font-bold text-gold-600 mt-4">{formatCurrency(car.price)}</p>
              </div>
              
              <div className="flex gap-3 mb-6">
                <a 
                  href={`https://wa.me/919999999999?text=Hi, I'm interested in ${car.name} (${car.year})`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-green-500 hover:bg-green-600 text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-colors"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  WhatsApp
                </a>
                <a 
                  href="tel:+919999999999"
                  className="flex-1 bg-navy-900 hover:bg-navy-800 text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  Call Now
                </a>
              </div>
            </div>

            {/* EMI Calculator */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-navy-900 mb-6 flex items-center gap-2">
                <span className="text-2xl">🧮</span>
                EMI Calculator
              </h2>
              
              <div className="space-y-5">
                {/* Loan Amount */}
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-sm font-medium text-gray-700">Loan Amount</label>
                    <span className="text-sm font-bold text-navy-900">{formatCurrency(loanAmount)}</span>
                  </div>
                  <input
                    type="range"
                    min={100000}
                    max={car.price}
                    step={50000}
                    value={loanAmount}
                    onChange={(e) => setLoanAmount(parseInt(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider-gold"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>₹1L</span>
                    <span>{formatCurrency(car.price)}</span>
                  </div>
                </div>
                
                {/* Tenure */}
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-sm font-medium text-gray-700">Tenure</label>
                    <span className="text-sm font-bold text-navy-900">{tenure} months</span>
                  </div>
                  <input
                    type="range"
                    min={12}
                    max={84}
                    step={6}
                    value={tenure}
                    onChange={(e) => setTenure(parseInt(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider-gold"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>12 months</span>
                    <span>84 months</span>
                  </div>
                </div>
                
                {/* Interest Rate */}
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-sm font-medium text-gray-700">Interest Rate</label>
                    <span className="text-sm font-bold text-navy-900">{interestRate}% p.a.</span>
                  </div>
                  <input
                    type="range"
                    min={7}
                    max={15}
                    step={0.5}
                    value={interestRate}
                    onChange={(e) => setInterestRate(parseFloat(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider-gold"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>7%</span>
                    <span>15%</span>
                  </div>
                </div>
                
                {/* EMI Result */}
                <div className="mt-6 p-4 bg-gradient-to-r from-navy-900 to-navy-800 rounded-xl text-white">
                  <p className="text-sm text-gray-300 mb-1">Your Monthly EMI</p>
                  <p className="text-3xl font-bold text-gold-400">{formatCurrency(emi)}</p>
                  
                  <div className="mt-4 pt-4 border-t border-white/20 grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-gray-400">Total Interest</p>
                      <p className="font-semibold">{formatCurrency(totalInterest)}</p>
                    </div>
                    <div>
                      <p className="text-gray-400">Total Payment</p>
                      <p className="font-semibold">{formatCurrency(totalPayment)}</p>
                    </div>
                  </div>
                </div>
                
                <Link
                  to="/car-loan"
                  className="block w-full text-center bg-gold-500 hover:bg-gold-600 text-navy-900 py-3 rounded-xl font-semibold transition-colors"
                >
                  Apply for Car Loan
                </Link>
              </div>
            </div>

            {/* Test Drive / Inquiry Form */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-navy-900 mb-6 flex items-center gap-2">
                <span className="text-2xl">📝</span>
                Book Test Drive / Inquiry
              </h2>
              
              {formSubmitted ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-navy-900">Thank You!</h3>
                  <p className="text-gray-600 mt-2">We'll contact you shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-gold-500 focus:border-transparent transition-all"
                      placeholder="Enter your name"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-gold-500 focus:border-transparent transition-all"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Preferred Date</label>
                    <input
                      type="date"
                      name="preferredDate"
                      value={formData.preferredDate}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-gold-500 focus:border-transparent transition-all"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={3}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-gold-500 focus:border-transparent transition-all resize-none"
                      placeholder="Any specific questions or requirements?"
                    />
                  </div>
                  
                  <button
                    type="submit"
                    className="w-full bg-navy-900 hover:bg-navy-800 text-white py-3 rounded-xl font-semibold transition-colors flex items-center justify-center gap-2"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    Submit Inquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Recommended Cars Section */}
        <div className="mt-16">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-navy-900 mb-2">
              Similar <span className="text-gold-500">Cars</span>
            </h2>
            <p className="text-gray-600">You might also be interested in these vehicles</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recommendedCars.map((recCar) => (
              <Link 
                key={recCar.id}
                to={`/cars/${recCar.id}`}
                className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={recCar.images[0]}
                    alt={recCar.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-navy-900/90 text-white text-xs px-2 py-1 rounded-full">
                    {recCar.year}
                  </div>
                  <div className="absolute top-3 right-3 bg-gold-500 text-navy-900 text-xs px-2 py-1 rounded-full font-semibold">
                    {recCar.fuel}
                  </div>
                </div>
                
                <div className="p-5">
                  <h3 className="text-lg font-bold text-navy-900 group-hover:text-gold-600 transition-colors">
                    {recCar.name}
                  </h3>
                  <p className="text-xl font-bold text-gold-600 mt-2">
                    {formatCurrency(recCar.price)}
                  </p>
                  
                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100 text-sm text-gray-600">
                    <span>{recCar.mileage}</span>
                    <span>{recCar.transmission}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          
          <div className="text-center mt-8">
            <Link
              to="/cars"
              className="inline-flex items-center gap-2 bg-navy-900 hover:bg-navy-800 text-white px-8 py-3 rounded-full font-semibold transition-colors"
            >
              View All Cars
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Fixed Bottom Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 z-40">
        <div className="flex gap-3">
          <a 
            href={`https://wa.me/919999999999?text=Hi, I'm interested in ${car.name} (${car.year})`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 bg-green-500 hover:bg-green-600 text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-colors"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            WhatsApp
          </a>
          <a 
            href="tel:+919999999999"
            className="flex-1 bg-navy-900 hover:bg-navy-800 text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            Call Now
          </a>
        </div>
      </div>

      {/* Add some custom styles for range sliders */}
      <style>{`
        .slider-gold::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: #d4af37;
          cursor: pointer;
          box-shadow: 0 2px 6px rgba(0,0,0,0.2);
        }
        .slider-gold::-moz-range-thumb {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: #d4af37;
          cursor: pointer;
          border: none;
          box-shadow: 0 2px 6px rgba(0,0,0,0.2);
        }
      `}</style>
    </div>
  );
}
