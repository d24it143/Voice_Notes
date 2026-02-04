import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Switch,
    Alert,
} from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { Ionicons } from '@expo/vector-icons';
import { getTheme } from '../theme';
import { RootState, AppDispatch } from '../store';
import { setTheme, setNotifications, setPeriodicReminders, setAIModel, setVoiceSettings } from '../store/slices/settingsSlice';
import storageService from '../services/storageService';
import notificationService from '../services/notificationService';

interface Props {
    navigation: any;
}

const SettingsScreen: React.FC<Props> = ({ navigation }) => {
    const dispatch = useDispatch<AppDispatch>();
    const settings = useSelector((state: RootState) => state.settings);
    const theme = getTheme(settings.theme);

    const handleToggleNotifications = async (value: boolean) => {
        dispatch(setNotifications(value));
        await storageService.saveSettings({ ...settings, notificationsEnabled: value });
    };

    const handleTogglePeriodicReminders = async (value: boolean) => {
        dispatch(setPeriodicReminders(value));
        await storageService.saveSettings({ ...settings, periodicRemindersEnabled: value });

        if (value) {
            const granted = await notificationService.requestPermissions();
            if (granted) {
                await notificationService.schedulePeriodicReminders();
                Alert.alert('Reminders Enabled', 'You will receive reminders every 4 hours (8 AM - 8 PM).');
            } else {
                dispatch(setPeriodicReminders(false));
                Alert.alert('Permission Denied', 'Please enable notifications in your device settings.');
            }
        } else {
            await notificationService.cancelAllReminders();
        }
    };

    const handleChangeAIModel = async (model: 'openai' | 'gemini') => {
        dispatch(setAIModel(model));
        await storageService.saveSettings({ ...settings, aiModel: model });
    };

    const handleChangeVoiceSpeed = async (speed: number) => {
        dispatch(setVoiceSettings({ speed }));
        await storageService.saveSettings({
            ...settings,
            voiceSettings: { ...settings.voiceSettings, speed },
        });
    };

    const handleLanguagePress = () => {
        const languages = [
            { label: 'English (US)', code: 'en-US' },
            { label: 'English (UK)', code: 'en-GB' },
            { label: 'Hindi', code: 'hi-IN' },
            { label: 'Spanish', code: 'es-ES' },
            { label: 'French', code: 'fr-FR' },
        ];

        Alert.alert(
            'Select Language',
            'Choose your preferred language for voice features',
            languages.map(lang => ({
                text: lang.label,
                onPress: async () => {
                    dispatch(setVoiceSettings({ language: lang.code }));
                    await storageService.saveSettings({
                        ...settings,
                        voiceSettings: { ...settings.voiceSettings, language: lang.code },
                    });
                }
            })),
            { cancelable: true }
        );
    };

    const styles = createStyles(theme);

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Ionicons name="arrow-back" size={28} color={theme.colors.text} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Settings</Text>
                <View style={{ width: 28 }} />
            </View>

            {/* Appearance Section */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Appearance</Text>
                <View style={styles.settingsList}>
                    <View style={styles.settingItem}>
                        <View style={styles.settingItemLeft}>
                            <Ionicons name="moon-outline" size={24} color={theme.colors.text} />
                            <View style={styles.settingItemText}>
                                <Text style={styles.settingItemTitle}>Dark Mode</Text>
                                <Text style={styles.settingItemDescription}>
                                    Toggle between light and dark themes
                                </Text>
                            </View>
                        </View>
                        <Switch
                            value={settings.theme === 'dark'}
                            onValueChange={(value) => {
                                dispatch(setTheme(value ? 'dark' : 'light'));
                            }}
                            trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
                            thumbColor={theme.colors.text}
                        />
                    </View>
                </View>
            </View>

            {/* Voice Settings Section */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Voice Settings</Text>
                <View style={styles.settingsList}>
                    <TouchableOpacity style={styles.settingItem} onPress={handleLanguagePress}>
                        <View style={styles.settingItemLeft}>
                            <Ionicons name="language-outline" size={24} color={theme.colors.text} />
                            <View style={styles.settingItemText}>
                                <Text style={styles.settingItemTitle}>Language</Text>
                                <Text style={styles.settingItemDescription}>
                                    {settings.voiceSettings.language}
                                </Text>
                            </View>
                        </View>
                        <Ionicons name="chevron-forward" size={20} color={theme.colors.textSecondary} />
                    </TouchableOpacity>

                    <View style={styles.settingItem}>
                        <View style={styles.settingItemLeft}>
                            <Ionicons name="speedometer-outline" size={24} color={theme.colors.text} />
                            <View style={styles.settingItemText}>
                                <Text style={styles.settingItemTitle}>Speech Speed</Text>
                                <Text style={styles.settingItemDescription}>
                                    {settings.voiceSettings.speed}x
                                </Text>
                            </View>
                        </View>
                        <View style={styles.speedButtons}>
                            <TouchableOpacity
                                onPress={() => handleChangeVoiceSpeed(0.5)}
                                style={[
                                    styles.speedButton,
                                    settings.voiceSettings.speed === 0.5 && styles.speedButtonActive,
                                ]}
                            >
                                <Text
                                    style={[
                                        styles.speedButtonText,
                                        settings.voiceSettings.speed === 0.5 && styles.speedButtonTextActive,
                                    ]}
                                >
                                    0.5x
                                </Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                onPress={() => handleChangeVoiceSpeed(1.0)}
                                style={[
                                    styles.speedButton,
                                    settings.voiceSettings.speed === 1.0 && styles.speedButtonActive,
                                ]}
                            >
                                <Text
                                    style={[
                                        styles.speedButtonText,
                                        settings.voiceSettings.speed === 1.0 && styles.speedButtonTextActive,
                                    ]}
                                >
                                    1.0x
                                </Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                onPress={() => handleChangeVoiceSpeed(1.5)}
                                style={[
                                    styles.speedButton,
                                    settings.voiceSettings.speed === 1.5 && styles.speedButtonActive,
                                ]}
                            >
                                <Text
                                    style={[
                                        styles.speedButtonText,
                                        settings.voiceSettings.speed === 1.5 && styles.speedButtonTextActive,
                                    ]}
                                >
                                    1.5x
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </View>

            {/* AI Settings Section */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>AI Settings</Text>
                <View style={styles.settingsList}>
                    <View style={styles.settingItem}>
                        <View style={styles.settingItemLeft}>
                            <Ionicons name="sparkles-outline" size={24} color={theme.colors.text} />
                            <View style={styles.settingItemText}>
                                <Text style={styles.settingItemTitle}>AI Model</Text>
                                <Text style={styles.settingItemDescription}>
                                    Choose your preferred AI service
                                </Text>
                            </View>
                        </View>
                    </View>
                    <View style={styles.aiModelButtons}>
                        <TouchableOpacity
                            onPress={() => handleChangeAIModel('openai')}
                            style={[
                                styles.aiModelButton,
                                settings.aiModel === 'openai' && styles.aiModelButtonActive,
                            ]}
                        >
                            <Text
                                style={[
                                    styles.aiModelButtonText,
                                    settings.aiModel === 'openai' && styles.aiModelButtonTextActive,
                                ]}
                            >
                                OpenAI GPT
                            </Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            onPress={() => handleChangeAIModel('gemini')}
                            style={[
                                styles.aiModelButton,
                                settings.aiModel === 'gemini' && styles.aiModelButtonActive,
                            ]}
                        >
                            <Text
                                style={[
                                    styles.aiModelButtonText,
                                    settings.aiModel === 'gemini' && styles.aiModelButtonTextActive,
                                ]}
                            >
                                Google Gemini
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>

            {/* Notifications Section */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Notifications</Text>
                <View style={styles.settingsList}>
                    <View style={styles.settingItem}>
                        <View style={styles.settingItemLeft}>
                            <Ionicons name="notifications-outline" size={24} color={theme.colors.text} />
                            <View style={styles.settingItemText}>
                                <Text style={styles.settingItemTitle}>Push Notifications</Text>
                                <Text style={styles.settingItemDescription}>
                                    Receive task reminders and updates
                                </Text>
                            </View>
                        </View>
                        <Switch
                            value={settings.notificationsEnabled}
                            onValueChange={handleToggleNotifications}
                            trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
                            thumbColor={theme.colors.text}
                        />
                    </View>

                    <View style={styles.settingItem}>
                        <View style={styles.settingItemLeft}>
                            <Ionicons name="time-outline" size={24} color={theme.colors.text} />
                            <View style={styles.settingItemText}>
                                <Text style={styles.settingItemTitle}>Periodic Reminders</Text>
                                <Text style={styles.settingItemDescription}>
                                    Remind me every 4 hours (8 AM - 8 PM)
                                </Text>
                            </View>
                        </View>
                        <Switch
                            value={settings.periodicRemindersEnabled}
                            onValueChange={handleTogglePeriodicReminders}
                            trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
                            thumbColor={theme.colors.text}
                        />
                    </View>
                </View>
            </View>

            {/* About Section */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>About</Text>
                <View style={styles.settingsList}>
                    <TouchableOpacity style={styles.settingItem}>
                        <View style={styles.settingItemLeft}>
                            <Ionicons name="information-circle-outline" size={24} color={theme.colors.text} />
                            <View style={styles.settingItemText}>
                                <Text style={styles.settingItemTitle}>App Version</Text>
                                <Text style={styles.settingItemDescription}>1.0.0</Text>
                            </View>
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.settingItem} onPress={() => navigation.navigate('Help')}>
                        <View style={styles.settingItemLeft}>
                            <Ionicons name="help-circle-outline" size={24} color={theme.colors.text} />
                            <Text style={styles.settingItemTitle}>Help & Support</Text>
                        </View>
                        <Ionicons name="chevron-forward" size={20} color={theme.colors.textSecondary} />
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.settingItem} onPress={() => navigation.navigate('PrivacyPolicy')}>
                        <View style={styles.settingItemLeft}>
                            <Ionicons name="document-text-outline" size={24} color={theme.colors.text} />
                            <Text style={styles.settingItemTitle}>Privacy Policy</Text>
                        </View>
                        <Ionicons name="chevron-forward" size={20} color={theme.colors.textSecondary} />
                    </TouchableOpacity>
                </View>
            </View>
        </ScrollView>
    );
};

const createStyles = (theme: any) => StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    scrollContent: {
        padding: theme.spacing.lg,
        paddingTop: 60,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: theme.spacing.xl,
    },
    headerTitle: {
        fontSize: theme.typography.fontSize.xl,
        fontWeight: 'bold',
        color: theme.colors.text,
    },
    section: {
        marginBottom: theme.spacing.xl,
    },
    sectionTitle: {
        fontSize: theme.typography.fontSize.lg,
        fontWeight: '600',
        color: theme.colors.text,
        marginBottom: theme.spacing.md,
    },
    settingsList: {
        backgroundColor: theme.colors.card,
        borderRadius: theme.borderRadius.md,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    settingItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: theme.spacing.md,
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.border,
    },
    settingItemLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    settingItemText: {
        marginLeft: theme.spacing.md,
        flex: 1,
    },
    settingItemTitle: {
        fontSize: theme.typography.fontSize.md,
        color: theme.colors.text,
        marginBottom: 2,
    },
    settingItemDescription: {
        fontSize: theme.typography.fontSize.xs,
        color: theme.colors.textSecondary,
    },
    speedButtons: {
        flexDirection: 'row',
    },
    speedButton: {
        paddingHorizontal: theme.spacing.sm,
        paddingVertical: theme.spacing.xs,
        borderRadius: theme.borderRadius.sm,
        marginLeft: theme.spacing.xs,
        backgroundColor: theme.colors.backgroundLight,
    },
    speedButtonActive: {
        backgroundColor: theme.colors.primary,
    },
    speedButtonText: {
        fontSize: theme.typography.fontSize.xs,
        color: theme.colors.textSecondary,
    },
    speedButtonTextActive: {
        color: theme.colors.background,
        fontWeight: '600',
    },
    aiModelButtons: {
        flexDirection: 'row',
        padding: theme.spacing.md,
        gap: theme.spacing.sm,
    },
    aiModelButton: {
        flex: 1,
        paddingVertical: theme.spacing.sm,
        paddingHorizontal: theme.spacing.md,
        borderRadius: theme.borderRadius.md,
        borderWidth: 1,
        borderColor: theme.colors.border,
        alignItems: 'center',
    },
    aiModelButtonActive: {
        backgroundColor: theme.colors.primary,
        borderColor: theme.colors.primary,
    },
    aiModelButtonText: {
        fontSize: theme.typography.fontSize.sm,
        color: theme.colors.text,
    },
    aiModelButtonTextActive: {
        color: theme.colors.background,
        fontWeight: '600',
    },
});

export default SettingsScreen;
