import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';

// Badge types
type BadgeType = 'new-arrival' | 'best-deal' | 'featured' | null;

// Sample car data with badges
const allCars = [
  {
    id: 1,
    name: 'BMW 5 Series',
    make: 'BMW',
    model: '5 Series',
    year: 2022,
    price: 4500000,
    mileage: '15,000 km',
    mileageNum: 15000,
    fuel: 'Petrol',
    transmission: 'Automatic',
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&h=400&fit=crop',
    badge: 'featured' as BadgeType,
  },
  {
    id: 2,
    name: 'Mercedes-Benz C-Class',
    make: 'Mercedes-Benz',
    model: 'C-Class',
    year: 2021,
    price: 4200000,
    mileage: '22,000 km',
    mileageNum: 22000,
    fuel: 'Diesel',
    transmission: 'Automatic',
    image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600&h=400&fit=crop',
    badge: 'best-deal' as BadgeType,
  },
  {
    id: 3,
    name: 'Audi A6',
    make: 'Audi',
    model: 'A6',
    year: 2023,
    price: 5200000,
    mileage: '8,000 km',
    mileageNum: 8000,
    fuel: 'Petrol',
    transmission: 'Automatic',
    image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=600&h=400&fit=crop',
    badge: 'new-arrival' as BadgeType,
  },
  {
    id: 4,
    name: 'Honda Civic',
    make: 'Honda',
    model: 'Civic',
    year: 2022,
    price: 2800000,
    mileage: '18,000 km',
    mileageNum: 18000,
    fuel: 'Petrol',
    transmission: 'Automatic',
    image: 'https://images.unsplash.com/photo-1606611013016-969c19ba27bb?w=600&h=400&fit=crop',
    badge: 'best-deal' as BadgeType,
  },
  {
    id: 5,
    name: 'Toyota Camry',
    make: 'Toyota',
    model: 'Camry',
    year: 2021,
    price: 3200000,
    mileage: '25,000 km',
    mileageNum: 25000,
    fuel: 'Hybrid',
    transmission: 'Automatic',
    image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=600&h=400&fit=crop',
    badge: null as BadgeType,
  },
  {
    id: 6,
    name: 'Lexus ES',
    make: 'Lexus',
    model: 'ES',
    year: 2023,
    price: 5800000,
    mileage: '5,000 km',
    mileageNum: 5000,
    fuel: 'Hybrid',
    transmission: 'Automatic',
    image: 'https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=600&h=400&fit=crop',
    badge: 'new-arrival' as BadgeType,
  },
  {
    id: 7,
    name: 'Hyundai Sonata',
    make: 'Hyundai',
    model: 'Sonata',
    year: 2022,
    price: 2500000,
    mileage: '20,000 km',
    mileageNum: 20000,
    fuel: 'Petrol',
    transmission: 'Automatic',
    image: 'https://images.unsplash.com/photo-1592853625511-ad0edcc69c07?w=600&h=400&fit=crop',
    badge: 'featured' as BadgeType,
  },
  {
    id: 8,
    name: 'Volkswagen Passat',
    make: 'Volkswagen',
    model: 'Passat',
    year: 2021,
    price: 3000000,
    mileage: '28,000 km',
    mileageNum: 28000,
    fuel: 'Diesel',
    transmission: 'Automatic',
    image: 'https://images.unsplash.com/photo-1632245889029-e406faaa34cd?w=600&h=400&fit=crop',
    badge: null as BadgeType,
  },
];

const carMakes = ['All Makes', 'BMW', 'Mercedes-Benz', 'Audi', 'Honda', 'Toyota', 'Lexus', 'Hyundai', 'Volkswagen'];
const carYears = ['All Years', '2023', '2022', '2021', '2020'];

const getModelsForMake = (make: string): string[] => {
  if (make === 'All Makes') return ['All Models'];
  const models = allCars.filter(car => car.make === make).map(car => car.model);
  return ['All Models', ...Array.from(new Set(models))];
};

// Sort options
type SortOption = 'newest' | 'price-low' | 'price-high' | 'mileage-low';

// Badge component
const CarBadge = ({ badge }: { badge: BadgeType }) => {
  if (!badge) return null;
  
  const badgeStyles = {
    'new-arrival': 'bg-gradient-to-r from-[#0a1628] to-[#1a3a5c] text-white',
    'best-deal': 'bg-gradient-to-r from-[#d4af37] to-[#f0d060] text-[#0a1628]',
    'featured': 'bg-gradient-to-r from-[#7c3aed] to-[#a855f7] text-white',
  };
  
  const badgeLabels = {
    'new-arrival': '✨ New Arrival',
    'best-deal': '🔥 Best Deal',
    'featured': '⭐ Featured',
  };
  
  return (
    <div className={`absolute top-4 left-4 z-10 px-3 py-1.5 rounded-full text-xs font-bold shadow-lg ${badgeStyles[badge]}`}>
      {badgeLabels[badge]}
    </div>
  );
};

export default function Cars() {
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 10000000]);
  const [selectedMake, setSelectedMake] = useState('All Makes');
  const [selectedModel, setSelectedModel] = useState('All Models');
  const [selectedYear, setSelectedYear] = useState('All Years');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOption, setSortOption] = useState<SortOption>('newest');

  const availableModels = useMemo(() => getModelsForMake(selectedMake), [selectedMake]);

  const filteredCars = useMemo(() => {
    let cars = allCars.filter(car => {
      const matchesPrice = car.price >= priceRange[0] && car.price <= priceRange[1];
      const matchesMake = selectedMake === 'All Makes' || car.make === selectedMake;
      const matchesModel = selectedModel === 'All Models' || car.model === selectedModel;
      const matchesYear = selectedYear === 'All Years' || car.year.toString() === selectedYear;
      
      // Search filter
      const searchLower = searchQuery.toLowerCase().trim();
      const matchesSearch = searchLower === '' || 
        car.name.toLowerCase().includes(searchLower) ||
        car.make.toLowerCase().includes(searchLower) ||
        car.model.toLowerCase().includes(searchLower);
      
      return matchesPrice && matchesMake && matchesModel && matchesYear && matchesSearch;
    });
    
    // Apply sorting
    switch (sortOption) {
      case 'price-low':
        cars = [...cars].sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        cars = [...cars].sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        cars = [...cars].sort((a, b) => b.year - a.year);
        break;
      case 'mileage-low':
        cars = [...cars].sort((a, b) => a.mileageNum - b.mileageNum);
        break;
    }
    
    return cars;
  }, [priceRange, selectedMake, selectedModel, selectedYear, searchQuery, sortOption]);

  const handleMakeChange = (make: string) => {
    setSelectedMake(make);
    setSelectedModel('All Models');
  };

  const resetFilters = () => {
    setPriceRange([0, 10000000]);
    setSelectedMake('All Makes');
    setSelectedModel('All Models');
    setSelectedYear('All Years');
    setSearchQuery('');
    setSortOption('newest');
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(price);
  };

  const FilterContent = () => (
    <>
      {/* Price Range */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-[#0a1628] mb-3">
          Price Range
        </label>
        <div className="space-y-3">
          <div className="flex justify-between text-sm text-gray-600">
            <span>{formatPrice(priceRange[0])}</span>
            <span>{formatPrice(priceRange[1])}</span>
          </div>
          <div className="space-y-2">
            <input
              type="range"
              min="0"
              max="10000000"
              step="100000"
              value={priceRange[0]}
              onChange={(e) => setPriceRange([Math.min(Number(e.target.value), priceRange[1] - 100000), priceRange[1]])}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#d4af37]"
            />
            <input
              type="range"
              min="0"
              max="10000000"
              step="100000"
              value={priceRange[1]}
              onChange={(e) => setPriceRange([priceRange[0], Math.max(Number(e.target.value), priceRange[0] + 100000)])}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#d4af37]"
            />
          </div>
        </div>
      </div>

      {/* Car Make */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-[#0a1628] mb-3">
          Car Make
        </label>
        <select
          value={selectedMake}
          onChange={(e) => handleMakeChange(e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#d4af37] focus:border-transparent bg-white text-[#0a1628] transition-all"
        >
          {carMakes.map((make) => (
            <option key={make} value={make}>{make}</option>
          ))}
        </select>
      </div>

      {/* Car Model */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-[#0a1628] mb-3">
          Car Model
        </label>
        <select
          value={selectedModel}
          onChange={(e) => setSelectedModel(e.target.value)}
          disabled={selectedMake === 'All Makes'}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#d4af37] focus:border-transparent bg-white text-[#0a1628] transition-all disabled:bg-gray-100 disabled:cursor-not-allowed"
        >
          {availableModels.map((model) => (
            <option key={model} value={model}>{model}</option>
          ))}
        </select>
      </div>

      {/* Year */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-[#0a1628] mb-3">
          Year
        </label>
        <select
          value={selectedYear}
          onChange={(e) => setSelectedYear(e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#d4af37] focus:border-transparent bg-white text-[#0a1628] transition-all"
        >
          {carYears.map((year) => (
            <option key={year} value={year}>{year}</option>
          ))}
        </select>
      </div>

      {/* Reset Button */}
      <button
        onClick={resetFilters}
        className="w-full py-3 px-4 border-2 border-[#0a1628] text-[#0a1628] rounded-lg font-semibold hover:bg-[#0a1628] hover:text-white transition-all duration-300"
      >
        Reset Filters
      </button>
    </>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page Header */}
      <div className="bg-gradient-to-r from-[#0a1628] to-[#1a2d4a] py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white text-center mb-4">
            Pre-Owned <span className="text-[#d4af37]">Cars</span>
          </h1>
          <p className="text-gray-300 text-center text-lg max-w-2xl mx-auto">
            Explore our curated collection of premium pre-owned vehicles, each thoroughly inspected for quality and performance.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Mobile Filter Toggle */}
        <div className="lg:hidden mb-6">
          <button
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-[#0a1628] text-white rounded-lg font-semibold hover:bg-[#1a2d4a] transition-all"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
            </svg>
            {isFilterOpen ? 'Hide Filters' : 'Show Filters'}
          </button>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filter Sidebar - Desktop */}
          <aside className="hidden lg:block w-80 flex-shrink-0">
            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-24">
              <h2 className="text-xl font-bold text-[#0a1628] mb-6 flex items-center gap-2">
                <svg className="w-5 h-5 text-[#d4af37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                </svg>
                Filter Cars
              </h2>
              <FilterContent />
            </div>
          </aside>

          {/* Mobile Filter Panel */}
          {isFilterOpen && (
            <div className="lg:hidden bg-white rounded-xl shadow-lg p-6 mb-6">
              <h2 className="text-xl font-bold text-[#0a1628] mb-6 flex items-center gap-2">
                <svg className="w-5 h-5 text-[#d4af37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                </svg>
                Filter Cars
              </h2>
              <FilterContent />
            </div>
          )}

          {/* Cars Grid */}
          <main className="flex-1">
            {/* Search Bar */}
            <div className="mb-6">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <input
                  type="text"
                  placeholder="Search by car name, make, or model..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#d4af37] focus:border-[#d4af37] bg-white text-[#0a1628] placeholder-gray-400 transition-all text-lg"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </div>
            </div>

            {/* Results Count and Sort */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
              <p className="text-gray-600">
                Showing <span className="font-semibold text-[#0a1628]">{filteredCars.length}</span> of {allCars.length} cars
                {searchQuery && (
                  <span className="ml-2 text-sm">
                    for "<span className="font-medium text-[#d4af37]">{searchQuery}</span>"
                  </span>
                )}
              </p>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <span className="font-medium">Sort by:</span>
                <select 
                  value={sortOption}
                  onChange={(e) => setSortOption(e.target.value as SortOption)}
                  className="px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-[#d4af37] focus:border-[#d4af37] bg-white text-[#0a1628] font-medium cursor-pointer transition-all"
                >
                  <option value="newest">Year: Newest First</option>
                  <option value="price-low">Price: Low → High</option>
                  <option value="price-high">Price: High → Low</option>
                  <option value="mileage-low">Mileage: Low → High</option>
                </select>
              </div>
            </div>

            {/* Cars Grid */}
            {filteredCars.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredCars.map((car) => (
                  <div
                    key={car.id}
                    className="bg-white rounded-xl shadow-lg overflow-hidden group hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
                  >
                    {/* Car Image */}
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={car.image}
                        alt={car.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      {/* Car Badge */}
                      <CarBadge badge={car.badge} />
                      {/* Year Badge - repositioned if there's a car badge */}
                      <div className={`absolute ${car.badge ? 'top-14' : 'top-4'} left-4 bg-[#0a1628]/90 text-white px-3 py-1 rounded-full text-sm font-medium z-[5]`}>
                        {car.year}
                      </div>
                      <div className="absolute top-4 right-4 bg-[#d4af37] text-[#0a1628] px-3 py-1 rounded-full text-sm font-bold">
                        {car.fuel}
                      </div>
                    </div>

                    {/* Car Details */}
                    <div className="p-5">
                      <h3 className="text-xl font-bold text-[#0a1628] mb-2 group-hover:text-[#d4af37] transition-colors">
                        {car.name}
                      </h3>
                      <p className="text-2xl font-bold text-[#d4af37] mb-4">
                        {formatPrice(car.price)}
                      </p>

                      {/* Specs */}
                      <div className="grid grid-cols-3 gap-2 mb-4">
                        <div className="text-center p-2 bg-gray-50 rounded-lg">
                          <svg className="w-5 h-5 mx-auto text-gray-400 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <span className="text-xs text-gray-600">{car.mileage}</span>
                        </div>
                        <div className="text-center p-2 bg-gray-50 rounded-lg">
                          <svg className="w-5 h-5 mx-auto text-gray-400 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                          </svg>
                          <span className="text-xs text-gray-600">{car.fuel}</span>
                        </div>
                        <div className="text-center p-2 bg-gray-50 rounded-lg">
                          <svg className="w-5 h-5 mx-auto text-gray-400 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                          <span className="text-xs text-gray-600">{car.transmission}</span>
                        </div>
                      </div>

                      {/* View Details Button */}
                      <Link
                        to={`/cars/${car.id}`}
                        className="block w-full text-center py-3 bg-[#0a1628] text-white rounded-lg font-semibold hover:bg-[#d4af37] hover:text-[#0a1628] transition-all duration-300"
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-white rounded-xl shadow-lg">
                <svg className="w-16 h-16 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h3 className="text-xl font-bold text-[#0a1628] mb-2">No Cars Found</h3>
                <p className="text-gray-500 mb-4">Try adjusting your filters to see more results.</p>
                <button
                  onClick={resetFilters}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#d4af37] text-[#0a1628] rounded-lg font-semibold hover:bg-[#c4a030] transition-all"
                >
                  Reset All Filters
                </button>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
