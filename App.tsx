import React, { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { Provider } from 'react-redux';
import { store } from './src/store';
import AppNavigator from './src/navigation/AppNavigator';
import storageService from './src/services/storageService';
import { useDispatch } from 'react-redux';
import { setTasks } from './src/store/slices/tasksSlice';
import notificationService from './src/services/notificationService';

// Component to load persisted data
function DataLoader({ children }: { children: React.ReactNode }) {
  const dispatch = useDispatch();

  useEffect(() => {
    loadPersistedData();
    initializeNotifications();
  }, []);

  const initializeNotifications = async () => {
    const granted = await notificationService.requestPermissions();
    if (granted) {
      // We check if reminders are enabled in settings and schedule them
      const settings = await storageService.getSettings();
      if (settings?.periodicRemindersEnabled !== false) {
        await notificationService.schedulePeriodicReminders();
      }
    }
  };

  const loadPersistedData = async () => {
    try {
      const tasks = await storageService.getTasks();
      const settings = await storageService.getSettings();

      if (tasks) {
        dispatch(setTasks(tasks));
      }

      // Settings are loaded via Redux initial state
    } catch (error) {
      console.error('Error loading persisted data:', error);
    }
  };

  return <>{children}</>;
}

export default function App() {
  return (
    <Provider store={store}>
      <DataLoader>
        <StatusBar style="light" />
        <AppNavigator />
      </DataLoader>
    </Provider>
  );
}
