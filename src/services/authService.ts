import { User, LoginCredentials, RegisterCredentials, ApiResponse } from '../types';
import storageService from './storageService';

// Mock user database (replace with real backend)
const MOCK_USERS = [
    {
        id: '1',
        name: 'Demo User',
        email: 'demo@voicenotes.com',
        password: 'demo123',
        profilePicture: 'https://ui-avatars.com/api/?name=Demo+User&background=00FFD1&color=0A2F2F',
        createdAt: new Date().toISOString(),
    },
];

class AuthService {
    async login(credentials: LoginCredentials): Promise<ApiResponse<{ user: User; token: string }>> {
        try {
            // Simulate API delay
            await new Promise(resolve => setTimeout(resolve, 1000));

            // Find user
            const mockUser = MOCK_USERS.find(
                u => u.email === credentials.email && u.password === credentials.password
            );

            if (!mockUser) {
                return {
                    success: false,
                    error: 'Invalid email or password',
                };
            }

            // Generate mock token
            const token = `mock_token_${Date.now()}`;

            // Remove password from user object
            const { password, ...user } = mockUser;

            // Save to storage
            await storageService.saveAuthToken(token);
            await storageService.saveUserData(user);

            return {
                success: true,
                data: { user, token },
            };
        } catch (error) {
            return {
                success: false,
                error: 'Login failed. Please try again.',
            };
        }
    }

    async register(credentials: RegisterCredentials): Promise<ApiResponse<{ user: User; token: string }>> {
        try {
            // Simulate API delay
            await new Promise(resolve => setTimeout(resolve, 1000));

            // Check if user already exists
            const existingUser = MOCK_USERS.find(u => u.email === credentials.email);
            if (existingUser) {
                return {
                    success: false,
                    error: 'Email already registered',
                };
            }

            // Create new user
            const newUser = {
                id: Date.now().toString(),
                name: credentials.name,
                email: credentials.email,
                profilePicture: `https://ui-avatars.com/api/?name=${encodeURIComponent(credentials.name)}&background=00FFD1&color=0A2F2F`,
                createdAt: new Date().toISOString(),
            };

            // Add to mock database
            MOCK_USERS.push({ ...newUser, password: credentials.password } as any);

            // Generate mock token
            const token = `mock_token_${Date.now()}`;

            // Save to storage
            await storageService.saveAuthToken(token);
            await storageService.saveUserData(newUser);

            return {
                success: true,
                data: { user: newUser, token },
            };
        } catch (error) {
            return {
                success: false,
                error: 'Registration failed. Please try again.',
            };
        }
    }

    async logout(): Promise<void> {
        try {
            await storageService.clearAuthToken();
            await storageService.clearUserData();
        } catch (error) {
            console.error('Logout error:', error);
            throw error;
        }
    }

    async checkAuth(): Promise<{ isAuthenticated: boolean; user: User | null; token: string | null }> {
        try {
            const token = await storageService.getAuthToken();
            const user = await storageService.getUserData();

            return {
                isAuthenticated: !!(token && user),
                user,
                token,
            };
        } catch (error) {
            return {
                isAuthenticated: false,
                user: null,
                token: null,
            };
        }
    }
}

export default new AuthService();
