import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
} from 'react-native';
import { useSelector } from 'react-redux';
import { Ionicons } from '@expo/vector-icons';
import { getTheme } from '../theme';
import { RootState } from '../store';

interface Props {
    navigation: any;
}

const HelpScreen: React.FC<Props> = ({ navigation }) => {
    const { theme: mode } = useSelector((state: RootState) => state.settings);
    const theme = getTheme(mode);

    const faqs = [
        {
            question: 'How do I record a voice note?',
            answer: 'On the main screen, tap the "Add Task" tab and then press the large microphone button in the center. Tap again to stop recording.',
        },
        {
            question: 'Can I edit a task after saving?',
            answer: 'Yes! Tap on any task on the Home screen to open the edit view where you can change the title or subtasks.',
        },
        {
            question: 'How does AI subtask generation work?',
            answer: 'VoiceNotes uses advanced AI to analyze your recorded task and automatically break it down into actionable subtasks.',
        },
        {
            question: 'Is my data secure?',
            answer: 'Your tasks are stored locally on your device and synced securely if you are logged in. We do not share your private data.',
        },
    ];

    return (
        <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Ionicons name="arrow-back" size={28} color={theme.colors.text} />
                </TouchableOpacity>
                <Text style={[styles.headerTitle, { color: theme.colors.text }]}>Help & Support</Text>
                <View style={{ width: 28 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Frequently Asked Questions</Text>

                {faqs.map((faq, index) => (
                    <View key={index} style={[styles.faqItem, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
                        <Text style={[styles.question, { color: theme.colors.primary }]}>{faq.question}</Text>
                        <Text style={[styles.answer, { color: theme.colors.textSecondary }]}>{faq.answer}</Text>
                    </View>
                ))}

                <View style={styles.contactSection}>
                    <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Contact Us</Text>
                    <View style={[styles.contactCard, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
                        <View style={styles.contactItem}>
                            <Ionicons name="mail-outline" size={24} color={theme.colors.primary} />
                            <Text style={[styles.contactText, { color: theme.colors.text }]}>support@voicenotes.app</Text>
                        </View>
                        <View style={styles.contactItem}>
                            <Ionicons name="chatbubble-ellipses-outline" size={24} color={theme.colors.success} />
                            <Text style={[styles.contactText, { color: theme.colors.text }]}>Live Chat (9 AM - 6 PM)</Text>
                        </View>
                    </View>
                </View>
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: 60,
        paddingBottom: 20,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    scrollContent: {
        padding: 20,
    },
    sectionTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 20,
        marginTop: 10,
    },
    faqItem: {
        padding: 16,
        borderRadius: 12,
        marginBottom: 16,
        borderWidth: 1,
    },
    question: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 8,
    },
    answer: {
        fontSize: 14,
        lineHeight: 20,
    },
    contactSection: {
        marginTop: 20,
    },
    contactCard: {
        padding: 20,
        borderRadius: 16,
        borderWidth: 1,
    },
    contactItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
    },
    contactText: {
        marginLeft: 15,
        fontSize: 16,
    },
});

export default HelpScreen;
