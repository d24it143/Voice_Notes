import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Settings, VoiceSettings } from '../../types';

const initialState: Settings = {
    theme: 'dark',
    voiceSettings: {
        language: 'en-US',
        speed: 1.0,
        autoPlay: true,
    },
    notificationsEnabled: true,
    periodicRemindersEnabled: true,
    aiModel: 'openai',
};

const settingsSlice = createSlice({
    name: 'settings',
    initialState,
    reducers: {
        setTheme: (state, action: PayloadAction<'dark' | 'light'>) => {
            state.theme = action.payload;
        },
        setVoiceSettings: (state, action: PayloadAction<Partial<VoiceSettings>>) => {
            state.voiceSettings = { ...state.voiceSettings, ...action.payload };
        },
        setNotifications: (state, action: PayloadAction<boolean>) => {
            state.notificationsEnabled = action.payload;
        },
        setPeriodicReminders: (state, action: PayloadAction<boolean>) => {
            state.periodicRemindersEnabled = action.payload;
        },
        setAIModel: (state, action: PayloadAction<'openai' | 'gemini'>) => {
            state.aiModel = action.payload;
        },
        resetSettings: (state) => {
            return initialState;
        },
    },
});

export const {
    setTheme,
    setVoiceSettings,
    setNotifications,
    setPeriodicReminders,
    setAIModel,
    resetSettings,
} = settingsSlice.actions;

export default settingsSlice.reducer;
