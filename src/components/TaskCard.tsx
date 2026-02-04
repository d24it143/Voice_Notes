import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Animated,
} from 'react-native';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';
import theme from '../theme';
import { Task } from '../types';
import SubtaskItem from './SubtaskItem';

interface TaskCardProps {
    task: Task;
    onPress: () => void;
    onToggleSubtask: (subtaskId: string) => void;
}

const TaskCard: React.FC<TaskCardProps> = ({ task, onPress, onToggleSubtask }) => {
    const [expanded, setExpanded] = useState(false);

    const completedCount = task.subtasks.filter(st => st.completed).length;
    const totalCount = task.subtasks.length;
    const progress = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

    const getStatusColor = () => {
        if (task.status === 'completed') return theme.colors.success;
        if (task.status === 'in-progress') return theme.colors.warning;
        return theme.colors.textSecondary;
    };

    const getStatusIcon = () => {
        if (task.status === 'completed') return 'checkmark-circle';
        if (task.status === 'in-progress') return 'time';
        return 'ellipse-outline';
    };

    return (
        <View style={styles.container}>
            <BlurView intensity={20} tint="dark" style={styles.blurContainer}>
                <View style={styles.card}>
                    {/* Header */}
                    <TouchableOpacity
                        onPress={() => setExpanded(!expanded)}
                        activeOpacity={0.8}
                        style={styles.header}
                    >
                        <View style={styles.headerLeft}>
                            <Ionicons
                                name={getStatusIcon()}
                                size={24}
                                color={getStatusColor()}
                            />
                            <View style={styles.titleContainer}>
                                <Text style={styles.title} numberOfLines={2}>
                                    {task.title}
                                </Text>
                                {task.isVoiceGenerated && (
                                    <View style={styles.voiceBadge}>
                                        <Ionicons name="mic" size={12} color={theme.colors.primary} />
                                        <Text style={styles.voiceBadgeText}>Voice</Text>
                                    </View>
                                )}
                            </View>
                        </View>
                        <TouchableOpacity onPress={onPress} style={styles.editButton}>
                            <Ionicons name="create-outline" size={20} color={theme.colors.primary} />
                        </TouchableOpacity>
                    </TouchableOpacity>

                    {/* Progress Bar */}
                    <View style={styles.progressContainer}>
                        <View style={styles.progressBar}>
                            <View
                                style={[
                                    styles.progressFill,
                                    { width: `${progress}%`, backgroundColor: getStatusColor() },
                                ]}
                            />
                        </View>
                        <Text style={styles.progressText}>
                            {completedCount}/{totalCount}
                        </Text>
                    </View>

                    {/* Subtasks */}
                    {expanded && (
                        <View style={styles.subtasksContainer}>
                            {task.subtasks.map((subtask) => (
                                <SubtaskItem
                                    key={subtask.id}
                                    subtask={subtask}
                                    onToggle={() => onToggleSubtask(subtask.id)}
                                />
                            ))}
                        </View>
                    )}

                    {/* Footer */}
                    <View style={styles.footer}>
                        <Text style={styles.timestamp}>
                            {new Date(task.updatedAt).toLocaleDateString()}
                        </Text>
                        <TouchableOpacity onPress={() => setExpanded(!expanded)}>
                            <Ionicons
                                name={expanded ? 'chevron-up' : 'chevron-down'}
                                size={20}
                                color={theme.colors.textSecondary}
                            />
                        </TouchableOpacity>
                    </View>
                </View>
            </BlurView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: theme.spacing.md,
        borderRadius: theme.borderRadius.lg,
        overflow: 'hidden',
    },
    blurContainer: {
        borderRadius: theme.borderRadius.lg,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: theme.colors.glassBorder,
    },
    card: {
        backgroundColor: theme.colors.glassBackground,
        padding: theme.spacing.md,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: theme.spacing.sm,
    },
    headerLeft: {
        flexDirection: 'row',
        flex: 1,
        alignItems: 'flex-start',
    },
    titleContainer: {
        flex: 1,
        marginLeft: theme.spacing.sm,
    },
    title: {
        color: theme.colors.text,
        fontSize: theme.typography.fontSize.md,
        fontWeight: '600',
        marginBottom: theme.spacing.xs,
    },
    voiceBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 255, 209, 0.1)',
        paddingHorizontal: theme.spacing.sm,
        paddingVertical: 2,
        borderRadius: theme.borderRadius.sm,
        alignSelf: 'flex-start',
    },
    voiceBadgeText: {
        color: theme.colors.primary,
        fontSize: theme.typography.fontSize.xs,
        marginLeft: 4,
        fontWeight: '500',
    },
    editButton: {
        padding: theme.spacing.xs,
    },
    progressContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: theme.spacing.sm,
    },
    progressBar: {
        flex: 1,
        height: 6,
        backgroundColor: theme.colors.border,
        borderRadius: theme.borderRadius.sm,
        overflow: 'hidden',
        marginRight: theme.spacing.sm,
    },
    progressFill: {
        height: '100%',
        borderRadius: theme.borderRadius.sm,
    },
    progressText: {
        color: theme.colors.textSecondary,
        fontSize: theme.typography.fontSize.xs,
        fontWeight: '600',
        minWidth: 40,
        textAlign: 'right',
    },
    subtasksContainer: {
        marginTop: theme.spacing.sm,
        paddingTop: theme.spacing.sm,
        borderTopWidth: 1,
        borderTopColor: theme.colors.border,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: theme.spacing.sm,
    },
    timestamp: {
        color: theme.colors.textMuted,
        fontSize: theme.typography.fontSize.xs,
    },
});

export default TaskCard;
