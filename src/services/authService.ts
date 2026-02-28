// Mock Auth Service - Replace with real API calls later
import { User, LoginCredentials, RegisterData } from '../types/auth';

// Mock users database (in real app, this would be on the backend)
const MOCK_USERS = [
  {
    id: '1',
    email: 'admin@autoelite.com',
    password: 'admin123', // In real app, this would be hashed with bcrypt
    name: 'Admin User',
    role: 'admin' as const
  },
  {
    id: '2',
    email: 'user@example.com',
    password: 'user123',
    name: 'John Doe',
    role: 'user' as const
  }
];

// Simulate JWT token generation
const generateToken = (user: User): string => {
  const payload = {
    sub: user.id,
    email: user.email,
    role: user.role,
    exp: Date.now() + 24 * 60 * 60 * 1000 // 24 hours
  };
  return btoa(JSON.stringify(payload));
};

// Simulate JWT token verification
export const verifyToken = (token: string): User | null => {
  try {
    const payload = JSON.parse(atob(token));
    if (payload.exp < Date.now()) {
      return null; // Token expired
    }
    const user = MOCK_USERS.find(u => u.id === payload.sub);
    if (user) {
      return { id: user.id, email: user.email, name: user.name, role: user.role };
    }
    return null;
  } catch {
    return null;
  }
};

// Login function
export const login = async (credentials: LoginCredentials): Promise<{ user: User; token: string }> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));

  const user = MOCK_USERS.find(
    u => u.email === credentials.email && u.password === credentials.password
  );

  if (!user) {
    throw new Error('Invalid email or password');
  }

  const userWithoutPassword: User = {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role
  };

  const token = generateToken(userWithoutPassword);

  return { user: userWithoutPassword, token };
};

// Register function
export const register = async (data: RegisterData): Promise<{ user: User; token: string }> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));

  // Check if email already exists
  if (MOCK_USERS.find(u => u.email === data.email)) {
    throw new Error('Email already registered');
  }

  // Create new user (in real app, password would be hashed)
  const newUser: User = {
    id: String(MOCK_USERS.length + 1),
    email: data.email,
    name: data.name,
    role: 'user' // New users are always regular users
  };

  // Add to mock database
  MOCK_USERS.push({
    ...newUser,
    password: data.password
  });

  const token = generateToken(newUser);

  return { user: newUser, token };
};

// Logout function
export const logout = async (): Promise<void> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 200));
  // In real app, you might want to invalidate the token on the server
};
