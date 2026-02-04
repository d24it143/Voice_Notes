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

const PrivacyPolicyScreen: React.FC<Props> = ({ navigation }) => {
    const { theme: mode } = useSelector((state: RootState) => state.settings);
    const theme = getTheme(mode);

    return (
        <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Ionicons name="arrow-back" size={28} color={theme.colors.text} />
                </TouchableOpacity>
                <Text style={[styles.headerTitle, { color: theme.colors.text }]}>Privacy Policy</Text>
                <View style={{ width: 28 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                <Text style={[styles.lastUpdated, { color: theme.colors.textSecondary }]}>Last Updated: February 2026</Text>

                <View style={styles.section}>
                    <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>1. Information We Collect</Text>
                    <Text style={[styles.text, { color: theme.colors.textSecondary }]}>
                        VoiceNotes collects your voice recordings for the sole purpose of transcription and task generation. We also collect basic profile info like your name and email.
                    </Text>
                </View>

                <View style={styles.section}>
                    <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>2. How We Use Data</Text>
                    <Text style={[styles.text, { color: theme.colors.textSecondary }]}>
                        We use AI services (OpenAI or Google Gemini) to process your voice notes into text. Your audio is processed temporarily and not used for training AI models unless explicitly opted in.
                    </Text>
                </View>

                <View style={styles.section}>
                    <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>3. Data Security</Text>
                    <Text style={[styles.text, { color: theme.colors.textSecondary }]}>
                        We use industry-standard encryption to protect your data during transit and at rest. Your privacy is our top priority.
                    </Text>
                </View>

                <View style={styles.section}>
                    <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>4. Changes to Policy</Text>
                    <Text style={[styles.text, { color: theme.colors.textSecondary }]}>
                        We may update this policy periodically. We will notify you of any major changes via the app or email.
                    </Text>
                </View>

                <View style={{ height: 40 }} />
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
    lastUpdated: {
        fontSize: 14,
        marginBottom: 20,
    },
    section: {
        marginBottom: 24,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    text: {
        fontSize: 15,
        lineHeight: 22,
    },
});

export default PrivacyPolicyScreen;
