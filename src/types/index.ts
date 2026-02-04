// User types
export interface User {
    id: string;
    name: string;
    email: string;
    profilePicture?: string;
    createdAt: string;
}

// Task types
export interface Subtask {
    id: string;
    title: string;
    completed: boolean;
    order: number;
}

export interface Task {
    id: string;
    title: string;
    description?: string;
    isVoiceGenerated: boolean;
    voiceAudioUrl?: string;
    subtasks: Subtask[];
    createdAt: string;
    updatedAt: string;
    status: 'pending' | 'in-progress' | 'completed';
}

// Settings types
export interface VoiceSettings {
    language: string;
    speed: number;
    autoPlay: boolean;
}

export interface Settings {
    theme: 'dark' | 'light';
    voiceSettings: VoiceSettings;
    notificationsEnabled: boolean;
    periodicRemindersEnabled: boolean;
    aiModel: 'openai' | 'gemini';
}

// Auth types
export interface AuthState {
    user: User | null;
    token: string | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    error: string | null;
}

export interface LoginCredentials {
    email: string;
    password: string;
}

export interface RegisterCredentials {
    name: string;
    email: string;
    password: string;
}

// Navigation types
export type RootStackParamList = {
    Splash: undefined;
    Login: undefined;
    Register: undefined;
    Main: undefined;
};

export type MainTabParamList = {
    Home: undefined;
    AddTask: undefined;
    Profile: undefined;
    Settings: undefined;
};

export type HomeStackParamList = {
    Dashboard: undefined;
    EditTask: { taskId: string };
};

// API Response types
export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    error?: string;
}

export interface AISubtaskResponse {
    subtasks: Array<{
        title: string;
        order: number;
    }>;
}
