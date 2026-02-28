// Car Service - Mock car management (Replace with real API later)
import { Car } from '../types/auth';

const STORAGE_KEY = 'autoelite_cars';

// Default cars
const DEFAULT_CARS: Car[] = [
  {
    id: '1',
    name: 'BMW 5 Series',
    brand: 'BMW',
    price: 4500000,
    year: 2022,
    mileage: '15,000 km',
    fuelType: 'Petrol',
    transmission: 'Automatic',
    description: 'Luxury sedan with premium features and exceptional performance.',
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&h=400&fit=crop',
    badge: 'featured',
    createdAt: '2024-01-15'
  },
  {
    id: '2',
    name: 'Mercedes-Benz C-Class',
    brand: 'Mercedes-Benz',
    price: 4200000,
    year: 2021,
    mileage: '22,000 km',
    fuelType: 'Diesel',
    transmission: 'Automatic',
    description: 'Elegant design with cutting-edge technology and comfort.',
    image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600&h=400&fit=crop',
    badge: 'best-deal',
    createdAt: '2024-01-10'
  },
  {
    id: '3',
    name: 'Audi A6',
    brand: 'Audi',
    price: 5200000,
    year: 2023,
    mileage: '8,000 km',
    fuelType: 'Petrol',
    transmission: 'Automatic',
    description: 'Sophisticated luxury sedan with advanced quattro technology.',
    image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=600&h=400&fit=crop',
    badge: 'new',
    createdAt: '2024-02-01'
  },
  {
    id: '4',
    name: 'Honda Civic',
    brand: 'Honda',
    price: 2800000,
    year: 2022,
    mileage: '18,000 km',
    fuelType: 'Petrol',
    transmission: 'CVT',
    description: 'Reliable and fuel-efficient sedan with sporty design.',
    image: 'https://images.unsplash.com/photo-1606611013016-969c19ba27bb?w=600&h=400&fit=crop',
    badge: 'best-deal',
    createdAt: '2024-01-20'
  },
  {
    id: '5',
    name: 'Toyota Camry',
    brand: 'Toyota',
    price: 3200000,
    year: 2021,
    mileage: '25,000 km',
    fuelType: 'Hybrid',
    transmission: 'Automatic',
    description: 'Premium hybrid sedan with exceptional fuel economy.',
    image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=600&h=400&fit=crop',
    createdAt: '2024-01-05'
  },
  {
    id: '6',
    name: 'Lexus ES',
    brand: 'Lexus',
    price: 5800000,
    year: 2023,
    mileage: '5,000 km',
    fuelType: 'Hybrid',
    transmission: 'Automatic',
    description: 'Ultra-luxury sedan with whisper-quiet cabin.',
    image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=600&h=400&fit=crop',
    badge: 'new',
    createdAt: '2024-02-05'
  }
];

// Initialize cars in localStorage if not present
const initializeCars = (): Car[] => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_CARS));
    return DEFAULT_CARS;
  }
  return JSON.parse(stored);
};

// Get all cars
export const getAllCars = async (): Promise<Car[]> => {
  await new Promise(resolve => setTimeout(resolve, 300));
  return initializeCars();
};

// Get car by ID
export const getCarById = async (id: string): Promise<Car | null> => {
  await new Promise(resolve => setTimeout(resolve, 200));
  const cars = initializeCars();
  return cars.find(car => car.id === id) || null;
};

// Add new car (Admin only)
export const addCar = async (carData: Omit<Car, 'id' | 'createdAt'>, token: string): Promise<Car> => {
  await new Promise(resolve => setTimeout(resolve, 500));
  
  // Verify admin token (mock verification)
  const payload = JSON.parse(atob(token));
  if (payload.role !== 'admin') {
    throw new Error('Unauthorized: Admin access required');
  }

  const cars = initializeCars();
  const newCar: Car = {
    ...carData,
    id: String(Date.now()),
    createdAt: new Date().toISOString().split('T')[0]
  };
  
  cars.push(newCar);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cars));
  
  return newCar;
};

// Update car (Admin only)
export const updateCar = async (id: string, carData: Partial<Car>, token: string): Promise<Car> => {
  await new Promise(resolve => setTimeout(resolve, 500));
  
  const payload = JSON.parse(atob(token));
  if (payload.role !== 'admin') {
    throw new Error('Unauthorized: Admin access required');
  }

  const cars = initializeCars();
  const index = cars.findIndex(car => car.id === id);
  
  if (index === -1) {
    throw new Error('Car not found');
  }

  cars[index] = { ...cars[index], ...carData };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cars));
  
  return cars[index];
};

// Delete car (Admin only)
export const deleteCar = async (id: string, token: string): Promise<void> => {
  await new Promise(resolve => setTimeout(resolve, 500));
  
  const payload = JSON.parse(atob(token));
  if (payload.role !== 'admin') {
    throw new Error('Unauthorized: Admin access required');
  }

  const cars = initializeCars();
  const filtered = cars.filter(car => car.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
};

// Reset to default cars
export const resetCars = (): void => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_CARS));
};
