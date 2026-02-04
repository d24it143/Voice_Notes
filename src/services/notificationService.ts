import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

// Configure notification behavior
Notifications.setNotificationHandler({
    handleNotification: async () => ({
        shouldShowAlert: true,
        shouldPlaySound: true,
        shouldSetBadge: true,
    }),
});

class NotificationService {
    async requestPermissions() {
        const { status: existingStatus } = await Notifications.getPermissionsAsync();
        let finalStatus = existingStatus;
        if (existingStatus !== 'granted') {
            const { status } = await Notifications.requestPermissionsAsync();
            finalStatus = status;
        }
        return finalStatus === 'granted';
    }

    async schedulePeriodicReminders() {
        // Cancel existing reminders first to avoid duplicates
        await this.cancelAllReminders();

        const reminderTimes = [
            { hour: 8, minute: 0 },
            { hour: 12, minute: 0 },
            { hour: 16, minute: 0 },
            { hour: 20, minute: 0 },
        ];

        for (const time of reminderTimes) {
            await Notifications.scheduleNotificationAsync({
                content: {
                    title: "VoiceNotes Reminder 🎙️",
                    body: "Time to record your progress! Capture your thoughts now.",
                    sound: true,
                },
                trigger: {
                    hour: time.hour,
                    minute: time.minute,
                    repeats: true,
                } as Notifications.DailyTriggerInput,
            });
        }
        console.log('Reminders scheduled for 8 AM, 12 PM, 4 PM, and 8 PM');
    }

    async cancelAllReminders() {
        await Notifications.cancelAllScheduledNotificationsAsync();
        console.log('All scheduled reminders cancelled');
    }

    async sendTestNotification() {
        await Notifications.scheduleNotificationAsync({
            content: {
                title: "VoiceNotes Test",
                body: "This is a test notification!",
            },
            trigger: null, // Send immediately
        });
    }
}

export default new NotificationService();
