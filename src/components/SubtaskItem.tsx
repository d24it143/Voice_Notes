import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../theme';
import { Subtask } from '../types';

interface SubtaskItemProps {
    subtask: Subtask;
    onToggle: () => void;
}

const SubtaskItem: React.FC<SubtaskItemProps> = ({ subtask, onToggle }) => {
    return (
        <TouchableOpacity
            onPress={onToggle}
            activeOpacity={0.7}
            style={styles.container}
        >
            <View style={styles.checkbox}>
                {subtask.completed ? (
                    <Ionicons
                        name="checkmark-circle"
                        size={24}
                        color={theme.colors.primary}
                    />
                ) : (
                    <Ionicons
                        name="ellipse-outline"
                        size={24}
                        color={theme.colors.textSecondary}
                    />
                )}
            </View>
            <Text
                style={[
                    styles.title,
                    subtask.completed && styles.titleCompleted,
                ]}
            >
                {subtask.title}
            </Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: theme.spacing.sm,
    },
    checkbox: {
        marginRight: theme.spacing.sm,
    },
    title: {
        flex: 1,
        color: theme.colors.text,
        fontSize: theme.typography.fontSize.sm,
    },
    titleCompleted: {
        color: theme.colors.textSecondary,
        textDecorationLine: 'line-through',
    },
});

export default SubtaskItem;
