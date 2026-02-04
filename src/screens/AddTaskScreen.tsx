import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Alert,
    ActivityIndicator,
    Modal,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useDispatch, useSelector } from 'react-redux';
import { Ionicons } from '@expo/vector-icons';
import { getTheme } from '../theme';
import { MainTabParamList, Subtask } from '../types';
import Button from '../components/Button';
import Input from '../components/Input';
import VoiceButton from '../components/VoiceButton';
import SubtaskItem from '../components/SubtaskItem';
import voiceService from '../services/voiceService';
import aiService from '../services/aiService';
import { addTask } from '../store/slices/tasksSlice';
import { AppDispatch, RootState } from '../store';

type AddTaskScreenNavigationProp = NativeStackNavigationProp<MainTabParamList, 'AddTask'>;

interface Props {
    navigation: AddTaskScreenNavigationProp;
}

const AddTaskScreen: React.FC<Props> = ({ navigation }) => {
    const dispatch = useDispatch<AppDispatch>();
    const { theme: mode } = useSelector((state: RootState) => state.settings);
    const theme = getTheme(mode);

    const [isRecording, setIsRecording] = useState(false);
    const [transcription, setTranscription] = useState('');
    const [subtasks, setSubtasks] = useState<Subtask[]>([]);
    const [isGenerating, setIsGenerating] = useState(false);
    const [audioUri, setAudioUri] = useState<string | null>(null);
    const [isSubtaskModalVisible, setIsSubtaskModalVisible] = useState(false);
    const [newSubtaskTitle, setNewSubtaskTitle] = useState('');

    const handleVoicePress = async () => {
        try {
            if (!isRecording) {
                await voiceService.startRecording();
                setIsRecording(true);
            } else {
                const uri = await voiceService.stopRecording();
                setIsRecording(false);
                setAudioUri(uri);

                if (uri) {
                    const text = await voiceService.transcribeAudio(uri);
                    setTranscription(text);
                }
            }
        } catch (error) {
            console.error('Voice recording error:', error);
            Alert.alert('Error', 'Failed to record audio. Please try again.');
            setIsRecording(false);
        }
    };

    const handleGenerateSubtasks = async () => {
        if (!transcription.trim()) {
            Alert.alert('Error', 'Please record a task first');
            return;
        }

        setIsGenerating(true);
        try {
            const generatedSubtasks = await aiService.generateSubtasks(transcription);

            const subtaskObjects: Subtask[] = generatedSubtasks.map((title, index) => ({
                id: `subtask_${Date.now()}_${index}`,
                title,
                completed: false,
                order: index + 1,
            }));

            setSubtasks(subtaskObjects);
        } catch (error) {
            console.error('Subtask generation error:', error);
            Alert.alert('Error', 'Failed to generate subtasks. Please try again.');
        } finally {
            setIsGenerating(false);
        }
    };

    const handleToggleSubtask = (subtaskId: string) => {
        setSubtasks(subtasks.map(st =>
            st.id === subtaskId ? { ...st, completed: !st.completed } : st
        ));
    };

    const handleRemoveSubtask = (subtaskId: string) => {
        setSubtasks(subtasks.filter(st => st.id !== subtaskId));
    };

    const handleAddManualSubtask = () => {
        setNewSubtaskTitle('');
        setIsSubtaskModalVisible(true);
    };

    const handleSaveSubtask = () => {
        if (newSubtaskTitle.trim()) {
            const newSubtask: Subtask = {
                id: `subtask_${Date.now()}`,
                title: newSubtaskTitle.trim(),
                completed: false,
                order: subtasks.length + 1,
            };
            setSubtasks([...subtasks, newSubtask]);
            setIsSubtaskModalVisible(false);
        } else {
            Alert.alert('Error', 'Subtask title cannot be empty');
        }
    };

    const handleSaveTask = () => {
        if (!transcription.trim()) {
            Alert.alert('Error', 'Please add a task title');
            return;
        }

        if (subtasks.length === 0) {
            Alert.alert('Error', 'Please generate or add at least one subtask');
            return;
        }

        const newTask = {
            id: `task_${Date.now()}`,
            title: transcription,
            isVoiceGenerated: !!audioUri,
            voiceAudioUrl: audioUri || undefined,
            subtasks,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            status: 'pending' as const,
        };

        dispatch(addTask(newTask));
        Alert.alert('Success', 'Task created successfully!', [
            { text: 'OK', onPress: () => navigation.navigate('Home' as any) },
        ]);
    };

    const styles = createStyles(theme);

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <Ionicons name="close" size={28} color={theme.colors.text} />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Add New Task</Text>
                    <View style={{ width: 28 }} />
                </View>

                {/* Voice Recording Section */}
                <View style={styles.voiceSection}>
                    <Text style={styles.sectionTitle}>Record Your Task</Text>
                    <View style={styles.voiceButtonContainer}>
                        <VoiceButton
                            isRecording={isRecording}
                            onPress={handleVoicePress}
                            size={120}
                        />
                    </View>
                    <Text style={styles.voiceInstructions}>
                        {isRecording
                            ? 'Recording... Tap again to stop'
                            : 'Tap the microphone to record your main task'}
                    </Text>
                </View>

                {/* Transcription */}
                {transcription && (
                    <View style={styles.transcriptionSection}>
                        <Text style={styles.sectionTitle}>Main Task</Text>
                        <Input
                            value={transcription}
                            onChangeText={setTranscription}
                            placeholder="Edit your task..."
                            multiline
                            numberOfLines={3}
                            style={styles.transcriptionInput}
                        />
                    </View>
                )}

                {/* Generate Subtasks Button */}
                {transcription && subtasks.length === 0 && (
                    <Button
                        title="Generate Subtasks with AI"
                        onPress={handleGenerateSubtasks}
                        loading={isGenerating}
                        icon={<Ionicons name="sparkles" size={20} color={theme.colors.background} />}
                        style={styles.generateButton}
                    />
                )}

                {/* Loading State */}
                {isGenerating && (
                    <View style={styles.loadingContainer}>
                        <ActivityIndicator size="large" color={theme.colors.primary} />
                        <Text style={styles.loadingText}>Generating subtasks...</Text>
                    </View>
                )}

                {/* Subtasks List */}
                {subtasks.length > 0 && (
                    <View style={styles.subtasksSection}>
                        <View style={styles.subtasksHeader}>
                            <Text style={styles.sectionTitle}>Subtasks ({subtasks.length})</Text>
                            <TouchableOpacity onPress={handleAddManualSubtask}>
                                <Ionicons name="add-circle" size={28} color={theme.colors.primary} />
                            </TouchableOpacity>
                        </View>

                        <View style={styles.subtasksList}>
                            {subtasks.map((subtask) => (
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

                        <Button
                            title="Regenerate Subtasks"
                            onPress={handleGenerateSubtasks}
                            variant="outline"
                            loading={isGenerating}
                            style={styles.regenerateButton}
                        />
                    </View>
                )}
            </ScrollView>

            {/* Save Button */}
            {transcription && subtasks.length > 0 && (
                <View style={styles.footer}>
                    <Button
                        title="Save Task"
                        onPress={handleSaveTask}
                        icon={<Ionicons name="checkmark" size={20} color={theme.colors.background} />}
                    />
                </View>
            )}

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
        marginBottom: theme.spacing.xl,
    },
    headerTitle: {
        fontSize: theme.typography.fontSize.xl,
        fontWeight: 'bold',
        color: theme.colors.text,
    },
    voiceSection: {
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1,
        minHeight: 350,
        marginBottom: theme.spacing.xl,
    },
    sectionTitle: {
        fontSize: theme.typography.fontSize.lg,
        fontWeight: '600',
        color: theme.colors.text,
        marginBottom: theme.spacing.md,
    },
    voiceButtonContainer: {
        marginVertical: theme.spacing.lg,
    },
    voiceInstructions: {
        fontSize: theme.typography.fontSize.sm,
        color: theme.colors.textSecondary,
        textAlign: 'center',
    },
    transcriptionSection: {
        marginBottom: theme.spacing.lg,
    },
    transcriptionInput: {
        minHeight: 80,
        textAlignVertical: 'top',
    },
    generateButton: {
        marginBottom: theme.spacing.lg,
    },
    loadingContainer: {
        alignItems: 'center',
        paddingVertical: theme.spacing.xl,
    },
    loadingText: {
        marginTop: theme.spacing.md,
        fontSize: theme.typography.fontSize.sm,
        color: theme.colors.textSecondary,
    },
    subtasksSection: {
        marginTop: theme.spacing.lg,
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
        marginBottom: theme.spacing.md,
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
    regenerateButton: {
        marginTop: theme.spacing.sm,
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

export default AddTaskScreen;
