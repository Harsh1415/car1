// Auth Types
export interface User {
  id: string;
  email: string;
  name: string;
  role: 'user' | 'admin';
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
}

export interface Car {
  id: string;
  name: string;
  brand: string;
  price: number;
  year: number;
  mileage: string;
  fuelType: string;
  transmission: string;
  description: string;
  image: string;
  badge?: 'new' | 'featured' | 'best-deal';
  createdAt: string;
}
