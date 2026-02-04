import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Alert,
    Modal,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { useSelector, useDispatch } from 'react-redux';
import { Ionicons } from '@expo/vector-icons';
import theme from '../theme';
import { HomeStackParamList, Subtask } from '../types';
import Button from '../components/Button';
import Input from '../components/Input';
import SubtaskItem from '../components/SubtaskItem';
import { updateTask, deleteTask, toggleSubtask, addSubtask, removeSubtask } from '../store/slices/tasksSlice';
import { RootState, AppDispatch } from '../store';

type EditTaskScreenNavigationProp = NativeStackNavigationProp<HomeStackParamList, 'EditTask'>;
type EditTaskScreenRouteProp = RouteProp<HomeStackParamList, 'EditTask'>;

interface Props {
    navigation: EditTaskScreenNavigationProp;
    route: EditTaskScreenRouteProp;
}

const EditTaskScreen: React.FC<Props> = ({ navigation, route }) => {
    const { taskId } = route.params;
    const dispatch = useDispatch<AppDispatch>();
    const task = useSelector((state: RootState) =>
        state.tasks.tasks.find(t => t.id === taskId)
    );

    const [title, setTitle] = useState(task?.title || '');
    const [description, setDescription] = useState(task?.description || '');
    const [isSubtaskModalVisible, setIsSubtaskModalVisible] = useState(false);
    const [newSubtaskTitle, setNewSubtaskTitle] = useState('');

    useEffect(() => {
        if (!task) {
            Alert.alert('Error', 'Task not found', [
                { text: 'OK', onPress: () => navigation.goBack() },
            ]);
        }
    }, [task]);

    if (!task) {
        return null;
    }

    const handleToggleSubtask = (subtaskId: string) => {
        dispatch(toggleSubtask({ taskId, subtaskId }));
    };

    const handleAddSubtask = () => {
        setNewSubtaskTitle('');
        setIsSubtaskModalVisible(true);
    };

    const handleSaveSubtask = () => {
        if (newSubtaskTitle.trim()) {
            const newSubtask: Subtask = {
                id: `subtask_${Date.now()}`,
                title: newSubtaskTitle.trim(),
                completed: false,
                order: task.subtasks.length + 1,
            };
            dispatch(addSubtask({ taskId, subtask: newSubtask }));
            setIsSubtaskModalVisible(false);
        } else {
            Alert.alert('Error', 'Subtask title cannot be empty');
        }
    };

    const handleRemoveSubtask = (subtaskId: string) => {
        Alert.alert(
            'Delete Subtask',
            'Are you sure you want to delete this subtask?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: () => dispatch(removeSubtask({ taskId, subtaskId })),
                },
            ]
        );
    };

    const handleSaveChanges = () => {
        if (!title.trim()) {
            Alert.alert('Error', 'Task title cannot be empty');
            return;
        }

        const updatedTask = {
            ...task,
            title: title.trim(),
            description: description.trim(),
            updatedAt: new Date().toISOString(),
        };

        dispatch(updateTask(updatedTask));
        Alert.alert('Success', 'Task updated successfully!', [
            { text: 'OK', onPress: () => navigation.goBack() },
        ]);
    };

    const handleDeleteTask = () => {
        Alert.alert(
            'Delete Task',
            'Are you sure you want to delete this task? This action cannot be undone.',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: () => {
                        dispatch(deleteTask(taskId));
                        navigation.goBack();
                    },
                },
            ]
        );
    };

    const completedCount = task.subtasks.filter(st => st.completed).length;
    const totalCount = task.subtasks.length;
    const progress = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

    const styles = createStyles(theme);

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <Ionicons name="arrow-back" size={28} color={theme.colors.text} />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Edit Task</Text>
                    <TouchableOpacity onPress={handleDeleteTask}>
                        <Ionicons name="trash-outline" size={24} color={theme.colors.error} />
                    </TouchableOpacity>
                </View>

                {/* Voice Badge */}
                {task.isVoiceGenerated && (
                    <View style={styles.voiceBadge}>
                        <Ionicons name="mic" size={16} color={theme.colors.primary} />
                        <Text style={styles.voiceBadgeText}>Created with Voice</Text>
                    </View>
                )}

                {/* Task Title */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Task Title</Text>
                    <Input
                        value={title}
                        onChangeText={setTitle}
                        placeholder="Enter task title"
                        multiline
                        numberOfLines={2}
                    />
                </View>

                {/* Task Description */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Description (Optional)</Text>
                    <Input
                        value={description}
                        onChangeText={setDescription}
                        placeholder="Add a description..."
                        multiline
                        numberOfLines={4}
                        style={styles.descriptionInput}
                    />
                </View>

                {/* Progress */}
                <View style={styles.progressSection}>
                    <Text style={styles.sectionTitle}>Progress</Text>
                    <View style={styles.progressContainer}>
                        <View style={styles.progressBar}>
                            <View
                                style={[
                                    styles.progressFill,
                                    { width: `${progress}%` },
                                ]}
                            />
                        </View>
                        <Text style={styles.progressText}>
                            {completedCount}/{totalCount}
                        </Text>
                    </View>
                </View>

                {/* Subtasks */}
                <View style={styles.section}>
                    <View style={styles.subtasksHeader}>
                        <Text style={styles.sectionTitle}>Subtasks ({task.subtasks.length})</Text>
                        <TouchableOpacity onPress={handleAddSubtask}>
                            <Ionicons name="add-circle" size={28} color={theme.colors.primary} />
                        </TouchableOpacity>
                    </View>

                    <View style={styles.subtasksList}>
                        {task.subtasks.map((subtask) => (
                            <View key={subtask.id} style={styles.subtaskRow}>
                                <View style={{ flex: 1 }}>
                                    <SubtaskItem
                                        subtask={subtask}
                                        onToggle={() => handleToggleSubtask(subtask.id)}
                                    />
                                </View>
                                <TouchableOpacity
                                    onPress={() => handleRemoveSubtask(subtask.id)}
                                    style={styles.removeButton}
                                >
                                    <Ionicons name="trash-outline" size={20} color={theme.colors.error} />
                                </TouchableOpacity>
                            </View>
                        ))}
                    </View>
                </View>

                {/* Metadata */}
                <View style={styles.metadata}>
                    <Text style={styles.metadataText}>
                        Created: {new Date(task.createdAt).toLocaleString()}
                    </Text>
                    <Text style={styles.metadataText}>
                        Updated: {new Date(task.updatedAt).toLocaleString()}
                    </Text>
                </View>
            </ScrollView>

            {/* Footer Buttons */}
            <View style={styles.footer}>
                <Button
                    title="Save Changes"
                    onPress={handleSaveChanges}
                    icon={<Ionicons name="checkmark" size={20} color={theme.colors.background} />}
                />
            </View>

            {/* Add Subtask Modal */}
            <Modal
                visible={isSubtaskModalVisible}
                transparent
                animationType="fade"
                onRequestClose={() => setIsSubtaskModalVisible(false)}
            >
                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    style={styles.modalOverlay}
                >
                    <View style={styles.modalContent}>
                        <View style={styles.modalHeader}>
                            <Text style={styles.modalTitle}>Add Subtask</Text>
                            <TouchableOpacity onPress={() => setIsSubtaskModalVisible(false)}>
                                <Ionicons name="close" size={24} color={theme.colors.text} />
                            </TouchableOpacity>
                        </View>

                        <View style={styles.modalBody}>
                            <Input
                                label="Subtask Title"
                                value={newSubtaskTitle}
                                onChangeText={setNewSubtaskTitle}
                                placeholder="What needs to be done?"
                                autoFocus
                            />
                        </View>

                        <View style={styles.modalFooter}>
                            <Button
                                title="Cancel"
                                onPress={() => setIsSubtaskModalVisible(false)}
                                variant="outline"
                                style={styles.modalButton}
                            />
                            <Button
                                title="Add"
                                onPress={handleSaveSubtask}
                                style={[styles.modalButton, { marginLeft: theme.spacing.md }]}
                            />
                        </View>
                    </View>
                </KeyboardAvoidingView>
            </Modal>
        </View>
    );
};

const createStyles = (theme: any) => StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    scrollContent: {
        padding: theme.spacing.lg,
        paddingBottom: 100,
        paddingTop: 60,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: theme.spacing.lg,
    },
    headerTitle: {
        fontSize: theme.typography.fontSize.xl,
        fontWeight: 'bold',
        color: theme.colors.text,
    },
    voiceBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 255, 209, 0.1)',
        paddingHorizontal: theme.spacing.md,
        paddingVertical: theme.spacing.sm,
        borderRadius: theme.borderRadius.md,
        alignSelf: 'flex-start',
        marginBottom: theme.spacing.lg,
    },
    voiceBadgeText: {
        color: theme.colors.primary,
        fontSize: theme.typography.fontSize.sm,
        marginLeft: theme.spacing.sm,
        fontWeight: '500',
    },
    section: {
        marginBottom: theme.spacing.lg,
    },
    sectionTitle: {
        fontSize: theme.typography.fontSize.md,
        fontWeight: '600',
        color: theme.colors.text,
        marginBottom: theme.spacing.sm,
    },
    descriptionInput: {
        minHeight: 100,
        textAlignVertical: 'top',
    },
    progressSection: {
        marginBottom: theme.spacing.lg,
    },
    progressContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    progressBar: {
        flex: 1,
        height: 8,
        backgroundColor: theme.colors.border,
        borderRadius: theme.borderRadius.sm,
        overflow: 'hidden',
        marginRight: theme.spacing.sm,
    },
    progressFill: {
        height: '100%',
        backgroundColor: theme.colors.primary,
        borderRadius: theme.borderRadius.sm,
    },
    progressText: {
        color: theme.colors.textSecondary,
        fontSize: theme.typography.fontSize.sm,
        fontWeight: '600',
        minWidth: 50,
        textAlign: 'right',
    },
    subtasksHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: theme.spacing.md,
    },
    subtasksList: {
        backgroundColor: theme.colors.card,
        borderRadius: theme.borderRadius.md,
        padding: theme.spacing.md,
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    subtaskRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    removeButton: {
        padding: theme.spacing.sm,
        marginLeft: theme.spacing.sm,
    },
    metadata: {
        marginTop: theme.spacing.lg,
        padding: theme.spacing.md,
        backgroundColor: theme.colors.card,
        borderRadius: theme.borderRadius.md,
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    metadataText: {
        color: theme.colors.textMuted,
        fontSize: theme.typography.fontSize.xs,
        marginBottom: theme.spacing.xs,
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: theme.spacing.lg,
        backgroundColor: theme.colors.background,
        borderTopWidth: 1,
        borderTopColor: theme.colors.border,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        padding: theme.spacing.lg,
    },
    modalContent: {
        backgroundColor: theme.colors.card,
        borderRadius: theme.borderRadius.lg,
        padding: theme.spacing.lg,
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: theme.spacing.lg,
    },
    modalTitle: {
        fontSize: theme.typography.fontSize.lg,
        fontWeight: 'bold',
        color: theme.colors.text,
    },
    modalBody: {
        marginBottom: theme.spacing.lg,
    },
    modalFooter: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
    },
    modalButton: {
        flex: 1,
    },
});

export default EditTaskScreen;
