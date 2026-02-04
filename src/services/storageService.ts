import AsyncStorage from '@react-native-async-storage/async-storage';

const KEYS = {
    AUTH_TOKEN: '@voicenotes_auth_token',
    USER_DATA: '@voicenotes_user_data',
    TASKS: '@voicenotes_tasks',
    SETTINGS: '@voicenotes_settings',
};

class StorageService {
    // Auth methods
    async saveAuthToken(token: string): Promise<void> {
        try {
            await AsyncStorage.setItem(KEYS.AUTH_TOKEN, token);
        } catch (error) {
            console.error('Error saving auth token:', error);
            throw error;
        }
    }

    async getAuthToken(): Promise<string | null> {
        try {
            return await AsyncStorage.getItem(KEYS.AUTH_TOKEN);
        } catch (error) {
            console.error('Error getting auth token:', error);
            return null;
        }
    }

    async clearAuthToken(): Promise<void> {
        try {
            await AsyncStorage.removeItem(KEYS.AUTH_TOKEN);
        } catch (error) {
            console.error('Error clearing auth token:', error);
            throw error;
        }
    }

    // User data methods
    async saveUserData(userData: any): Promise<void> {
        try {
            await AsyncStorage.setItem(KEYS.USER_DATA, JSON.stringify(userData));
        } catch (error) {
            console.error('Error saving user data:', error);
            throw error;
        }
    }

    async getUserData(): Promise<any | null> {
        try {
            const data = await AsyncStorage.getItem(KEYS.USER_DATA);
            return data ? JSON.parse(data) : null;
        } catch (error) {
            console.error('Error getting user data:', error);
            return null;
        }
    }

    async clearUserData(): Promise<void> {
        try {
            await AsyncStorage.removeItem(KEYS.USER_DATA);
        } catch (error) {
            console.error('Error clearing user data:', error);
            throw error;
        }
    }

    // Tasks methods
    async saveTasks(tasks: any[]): Promise<void> {
        try {
            await AsyncStorage.setItem(KEYS.TASKS, JSON.stringify(tasks));
        } catch (error) {
            console.error('Error saving tasks:', error);
            throw error;
        }
    }

    async getTasks(): Promise<any[] | null> {
        try {
            const data = await AsyncStorage.getItem(KEYS.TASKS);
            return data ? JSON.parse(data) : null;
        } catch (error) {
            console.error('Error getting tasks:', error);
            return null;
        }
    }

    async clearTasks(): Promise<void> {
        try {
            await AsyncStorage.removeItem(KEYS.TASKS);
        } catch (error) {
            console.error('Error clearing tasks:', error);
            throw error;
        }
    }

    // Settings methods
    async saveSettings(settings: any): Promise<void> {
        try {
            await AsyncStorage.setItem(KEYS.SETTINGS, JSON.stringify(settings));
        } catch (error) {
            console.error('Error saving settings:', error);
            throw error;
        }
    }

    async getSettings(): Promise<any | null> {
        try {
            const data = await AsyncStorage.getItem(KEYS.SETTINGS);
            return data ? JSON.parse(data) : null;
        } catch (error) {
            console.error('Error getting settings:', error);
            return null;
        }
    }

    async clearSettings(): Promise<void> {
        try {
            await AsyncStorage.removeItem(KEYS.SETTINGS);
        } catch (error) {
            console.error('Error clearing settings:', error);
            throw error;
        }
    }

    // Clear all data
    async clearAll(): Promise<void> {
        try {
            await AsyncStorage.multiRemove([
                KEYS.AUTH_TOKEN,
                KEYS.USER_DATA,
                KEYS.TASKS,
                KEYS.SETTINGS,
            ]);
        } catch (error) {
            console.error('Error clearing all data:', error);
            throw error;
        }
    }
}

export default new StorageService();
