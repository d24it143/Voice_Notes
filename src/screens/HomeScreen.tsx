import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    RefreshControl,
    TouchableOpacity,
    Image,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useSelector, useDispatch } from 'react-redux';
import { Ionicons } from '@expo/vector-icons';
import { getTheme } from '../theme';
import { HomeStackParamList } from '../types';
import { RootState, AppDispatch } from '../store';
import TaskCard from '../components/TaskCard';
import VoiceButton from '../components/VoiceButton';
import { toggleSubtask } from '../store/slices/tasksSlice';
import storageService from '../services/storageService';

type HomeScreenNavigationProp = NativeStackNavigationProp<HomeStackParamList, 'Dashboard'>;

interface Props {
    navigation: HomeScreenNavigationProp;
}

const HomeScreen: React.FC<Props> = ({ navigation }) => {
    const dispatch = useDispatch<AppDispatch>();
    const { user } = useSelector((state: RootState) => state.auth);
    const { tasks } = useSelector((state: RootState) => state.tasks);
    const { theme: mode } = useSelector((state: RootState) => state.settings);
    const theme = getTheme(mode);
    const [refreshing, setRefreshing] = useState(false);

    useEffect(() => {
        // Save tasks to storage whenever they change
        storageService.saveTasks(tasks);
    }, [tasks]);

    const onRefresh = async () => {
        setRefreshing(true);
        // Simulate refresh delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        setRefreshing(false);
    };

    const handleToggleSubtask = (taskId: string, subtaskId: string) => {
        dispatch(toggleSubtask({ taskId, subtaskId }));
    };

    const getGreeting = () => {
        const hour = new Date().getHours();
        if (hour < 12) return 'Good Morning';
        if (hour < 18) return 'Good Afternoon';
        return 'Good Evening';
    };

    const stats = {
        total: tasks.length,
        completed: tasks.filter(t => t.status === 'completed').length,
        pending: tasks.filter(t => t.status === 'pending').length,
    };

    const styles = createStyles(theme);

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <View>
                    <Text style={styles.greeting}>{getGreeting()}</Text>
                    <Text style={styles.userName}>{user?.name || 'User'}</Text>
                </View>
                <TouchableOpacity
                    onPress={() => navigation.navigate('Profile' as any)}
                    style={styles.profileButton}
                >
                    {user?.profilePicture ? (
                        <Image source={{ uri: user.profilePicture }} style={styles.profileImage} />
                    ) : (
                        <Ionicons name="person-circle" size={48} color={theme.colors.primary} />
                    )}
                </TouchableOpacity>
            </View>

            {/* Stats */}
            <View style={styles.statsContainer}>
                <View style={styles.statCard}>
                    <Text style={styles.statValue}>{stats.total}</Text>
                    <Text style={styles.statLabel}>Total Tasks</Text>
                </View>
                <View style={styles.statCard}>
                    <Text style={[styles.statValue, { color: theme.colors.success }]}>
                        {stats.completed}
                    </Text>
                    <Text style={styles.statLabel}>Completed</Text>
                </View>
                <View style={styles.statCard}>
                    <Text style={[styles.statValue, { color: theme.colors.warning }]}>
                        {stats.pending}
                    </Text>
                    <Text style={styles.statLabel}>Pending</Text>
                </View>
            </View>

            {/* Voice Button */}
            <View style={styles.voiceButtonContainer}>
                <VoiceButton
                    isRecording={false}
                    onPress={() => navigation.navigate('AddTask' as any)}
                />
                <Text style={styles.voiceButtonText}>Tap to create a new task</Text>
            </View>

            {/* Tasks List */}
            <View style={styles.tasksSection}>
                <View style={styles.tasksSectionHeader}>
                    <Text style={styles.sectionTitle}>Recent Tasks</Text>
                    {tasks.length > 0 && (
                        <TouchableOpacity>
                            <Text style={styles.seeAllText}>See All</Text>
                        </TouchableOpacity>
                    )}
                </View>

                {tasks.length === 0 ? (
                    <View style={styles.emptyState}>
                        <Ionicons name="document-text-outline" size={80} color={theme.colors.textMuted} />
                        <Text style={styles.emptyStateTitle}>No tasks yet</Text>
                        <Text style={styles.emptyStateText}>
                            Tap the microphone button to create your first voice-driven task
                        </Text>
                    </View>
                ) : (
                    <FlatList
                        data={tasks}
                        keyExtractor={(item) => item.id}
                        renderItem={({ item }) => (
                            <TaskCard
                                task={item}
                                onPress={() => navigation.navigate('EditTask', { taskId: item.id })}
                                onToggleSubtask={(subtaskId) => handleToggleSubtask(item.id, subtaskId)}
                            />
                        )}
                        contentContainerStyle={styles.tasksList}
                        refreshControl={
                            <RefreshControl
                                refreshing={refreshing}
                                onRefresh={onRefresh}
                                tintColor={theme.colors.primary}
                            />
                        }
                        showsVerticalScrollIndicator={false}
                    />
                )}
            </View>
        </View>
    );
};

const createStyles = (theme: any) => StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: theme.spacing.lg,
        paddingTop: 60,
    },
    // ... rest of the styles using theme.spacing etc
    greeting: {
        fontSize: theme.typography.fontSize.md,
        color: theme.colors.textSecondary,
    },
    userName: {
        fontSize: theme.typography.fontSize.xl,
        fontWeight: 'bold',
        color: theme.colors.text,
        marginTop: theme.spacing.xs,
    },
    profileButton: {
        borderRadius: 24,
        overflow: 'hidden',
    },
    profileImage: {
        width: 48,
        height: 48,
        borderRadius: 24,
    },
    statsContainer: {
        flexDirection: 'row',
        paddingHorizontal: theme.spacing.lg,
        marginBottom: theme.spacing.lg,
    },
    statCard: {
        flex: 1,
        backgroundColor: theme.colors.card,
        padding: theme.spacing.md,
        borderRadius: theme.borderRadius.md,
        marginHorizontal: theme.spacing.xs,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    statValue: {
        fontSize: theme.typography.fontSize.xl,
        fontWeight: 'bold',
        color: theme.colors.primary,
        marginBottom: theme.spacing.xs,
    },
    statLabel: {
        fontSize: theme.typography.fontSize.xs,
        color: theme.colors.textSecondary,
    },
    voiceButtonContainer: {
        alignItems: 'center',
        paddingVertical: theme.spacing.xl,
    },
    voiceButtonText: {
        marginTop: theme.spacing.md,
        fontSize: theme.typography.fontSize.sm,
        color: theme.colors.textSecondary,
    },
    tasksSection: {
        flex: 1,
        paddingHorizontal: theme.spacing.lg,
    },
    tasksSectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: theme.spacing.md,
    },
    sectionTitle: {
        fontSize: theme.typography.fontSize.lg,
        fontWeight: '600',
        color: theme.colors.text,
    },
    seeAllText: {
        fontSize: theme.typography.fontSize.sm,
        color: theme.colors.primary,
    },
    tasksList: {
        paddingBottom: theme.spacing.xl,
    },
    emptyState: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: theme.spacing.xxl,
    },
    emptyStateTitle: {
        fontSize: theme.typography.fontSize.lg,
        fontWeight: '600',
        color: theme.colors.text,
        marginTop: theme.spacing.lg,
        marginBottom: theme.spacing.sm,
    },
    emptyStateText: {
        fontSize: theme.typography.fontSize.sm,
        color: theme.colors.textSecondary,
        textAlign: 'center',
        paddingHorizontal: theme.spacing.xl,
    },
});

export default HomeScreen;
