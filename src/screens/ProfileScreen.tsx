import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Image,
    Alert,
    Modal,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';
import { CommonActions } from '@react-navigation/native';
import { useSelector, useDispatch } from 'react-redux';
import { Ionicons } from '@expo/vector-icons';
import { getTheme } from '../theme';
import Button from '../components/Button';
import Input from '../components/Input';
import { RootState, AppDispatch } from '../store';
import { logout, updateUser } from '../store/slices/authSlice';
import storageService from '../services/storageService';
import authService from '../services/authService';

interface Props {
    navigation: any;
}

const ProfileScreen: React.FC<Props> = ({ navigation }) => {
    const dispatch = useDispatch<AppDispatch>();
    const { user } = useSelector((state: RootState) => state.auth);
    const { tasks } = useSelector((state: RootState) => state.tasks);
    const { theme: mode } = useSelector((state: RootState) => state.settings);
    const theme = getTheme(mode);

    const [isEditModalVisible, setIsEditModalVisible] = useState(false);
    const [newName, setNewName] = useState(user?.name || '');

    const stats = {
        total: tasks.length,
        completed: tasks.filter(t => t.status === 'completed').length,
        inProgress: tasks.filter(t => t.status === 'in-progress').length,
        pending: tasks.filter(t => t.status === 'pending').length,
    };

    const handleLogout = () => {
        Alert.alert(
            'Logout',
            'Are you sure you want to logout?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Logout',
                    style: 'destructive',
                    onPress: async () => {
                        await authService.logout();
                        dispatch(logout());
                        navigation.dispatch(
                            CommonActions.reset({
                                index: 0,
                                routes: [{ name: 'Login' }],
                            })
                        );
                    },
                },
            ]
        );
    };

    const handleEditProfile = () => {
        setNewName(user?.name || '');
        setIsEditModalVisible(true);
    };

    const handleSaveProfile = async () => {
        if (!newName.trim()) {
            Alert.alert('Error', 'Name cannot be empty');
            return;
        }

        try {
            // Update local state
            dispatch(updateUser({ name: newName.trim() }));

            // Persist to storage
            if (user) {
                const updatedUser = { ...user, name: newName.trim() };
                await storageService.saveUserData(updatedUser);
            }

            setIsEditModalVisible(false);
            Alert.alert('Success', 'Profile updated successfully!');
        } catch (error) {
            Alert.alert('Error', 'Failed to update profile');
        }
    };

    const handleChangePassword = () => {
        Alert.alert(
            'Change Password',
            'Feature coming soon! For now, please use the reset link if needed.',
            [{ text: 'OK' }]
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
                <Text style={styles.headerTitle}>Profile</Text>
                <View style={{ width: 28 }} />
            </View>

            {/* Profile Info */}
            <View style={styles.profileCard}>
                {user?.profilePicture ? (
                    <Image source={{ uri: user.profilePicture }} style={styles.profileImage} />
                ) : (
                    <View style={styles.profileImagePlaceholder}>
                        <Ionicons name="person" size={60} color={theme.colors.primary} />
                    </View>
                )}
                <Text style={styles.userName}>{user?.name || 'User'}</Text>
                <Text style={styles.userEmail}>{user?.email || 'user@example.com'}</Text>

                <TouchableOpacity style={styles.editProfileButton} onPress={handleEditProfile}>
                    <Ionicons name="create-outline" size={20} color={theme.colors.primary} />
                    <Text style={styles.editProfileText}>Edit Profile</Text>
                </TouchableOpacity>
            </View>

            {/* Statistics */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Task Statistics</Text>
                <View style={styles.statsGrid}>
                    <View style={styles.statCard}>
                        <Ionicons name="document-text" size={32} color={theme.colors.primary} />
                        <Text style={styles.statValue}>{stats.total}</Text>
                        <Text style={styles.statLabel}>Total Tasks</Text>
                    </View>
                    <View style={styles.statCard}>
                        <Ionicons name="checkmark-circle" size={32} color={theme.colors.success} />
                        <Text style={[styles.statValue, { color: theme.colors.success }]}>
                            {stats.completed}
                        </Text>
                        <Text style={styles.statLabel}>Completed</Text>
                    </View>
                    <View style={styles.statCard}>
                        <Ionicons name="time" size={32} color={theme.colors.warning} />
                        <Text style={[styles.statValue, { color: theme.colors.warning }]}>
                            {stats.inProgress}
                        </Text>
                        <Text style={styles.statLabel}>In Progress</Text>
                    </View>
                    <View style={styles.statCard}>
                        <Ionicons name="ellipse-outline" size={32} color={theme.colors.textSecondary} />
                        <Text style={styles.statValue}>{stats.pending}</Text>
                        <Text style={styles.statLabel}>Pending</Text>
                    </View>
                </View>
            </View>

            {/* Account Actions */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Account</Text>
                <View style={styles.menuList}>
                    <TouchableOpacity style={styles.menuItem} onPress={handleEditProfile}>
                        <View style={styles.menuItemLeft}>
                            <Ionicons name="person-outline" size={24} color={theme.colors.text} />
                            <Text style={styles.menuItemText}>Edit Profile</Text>
                        </View>
                        <Ionicons name="chevron-forward" size={20} color={theme.colors.textSecondary} />
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.menuItem} onPress={handleChangePassword}>
                        <View style={styles.menuItemLeft}>
                            <Ionicons name="lock-closed-outline" size={24} color={theme.colors.text} />
                            <Text style={styles.menuItemText}>Change Password</Text>
                        </View>
                        <Ionicons name="chevron-forward" size={20} color={theme.colors.textSecondary} />
                    </TouchableOpacity>
                </View>
            </View>

            {/* Logout Button */}
            <View style={styles.logoutSection}>
                <Button
                    title="Logout"
                    onPress={handleLogout}
                    variant="outline"
                    icon={<Ionicons name="log-out-outline" size={20} color={theme.colors.error} />}
                    textStyle={{ color: theme.colors.error }}
                    style={{ borderColor: theme.colors.error }}
                />
            </View>

            {/* App Info */}
            <View style={styles.appInfo}>
                <Text style={styles.appInfoText}>VoiceNotes v1.0.0</Text>
                <Text style={styles.appInfoText}>Made with ❤️ for productivity</Text>
            </View>

            {/* Edit Profile Modal */}
            <Modal
                visible={isEditModalVisible}
                transparent
                animationType="fade"
                onRequestClose={() => setIsEditModalVisible(false)}
            >
                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    style={styles.modalOverlay}
                >
                    <View style={styles.modalContent}>
                        <View style={styles.modalHeader}>
                            <Text style={styles.modalTitle}>Edit Profile</Text>
                            <TouchableOpacity onPress={() => setIsEditModalVisible(false)}>
                                <Ionicons name="close" size={24} color={theme.colors.text} />
                            </TouchableOpacity>
                        </View>

                        <View style={styles.modalBody}>
                            <Input
                                label="Full Name"
                                value={newName}
                                onChangeText={setNewName}
                                placeholder="Enter your name"
                                autoFocus
                            />
                        </View>

                        <View style={styles.modalFooter}>
                            <Button
                                title="Cancel"
                                onPress={() => setIsEditModalVisible(false)}
                                variant="outline"
                                style={styles.modalButton}
                            />
                            <Button
                                title="Save"
                                onPress={handleSaveProfile}
                                style={[styles.modalButton, { marginLeft: theme.spacing.md }]}
                            />
                        </View>
                    </View>
                </KeyboardAvoidingView>
            </Modal>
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
    profileCard: {
        alignItems: 'center',
        backgroundColor: theme.colors.card,
        borderRadius: theme.borderRadius.lg,
        padding: theme.spacing.xl,
        marginBottom: theme.spacing.lg,
    },
    profileImage: {
        width: 100,
        height: 100,
        borderRadius: 50,
        marginBottom: theme.spacing.md,
    },
    profileImagePlaceholder: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: theme.colors.backgroundLight,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: theme.spacing.md,
    },
    userName: {
        fontSize: theme.typography.fontSize.xl,
        fontWeight: 'bold',
        color: theme.colors.text,
        marginBottom: theme.spacing.xs,
    },
    userEmail: {
        fontSize: theme.typography.fontSize.sm,
        color: theme.colors.textSecondary,
        marginBottom: theme.spacing.md,
    },
    editProfileButton: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: theme.spacing.md,
        paddingVertical: theme.spacing.sm,
        borderRadius: theme.borderRadius.md,
        borderWidth: 1,
        borderColor: theme.colors.primary,
    },
    editProfileText: {
        color: theme.colors.primary,
        fontSize: theme.typography.fontSize.sm,
        marginLeft: theme.spacing.xs,
        fontWeight: '500',
    },
    section: {
        marginBottom: theme.spacing.lg,
    },
    sectionTitle: {
        fontSize: theme.typography.fontSize.lg,
        fontWeight: '600',
        color: theme.colors.text,
        marginBottom: theme.spacing.md,
    },
    statsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    statCard: {
        width: '48%',
        backgroundColor: theme.colors.card,
        borderRadius: theme.borderRadius.md,
        padding: theme.spacing.md,
        marginBottom: theme.spacing.sm,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    statValue: {
        fontSize: theme.typography.fontSize.xl,
        fontWeight: 'bold',
        color: theme.colors.primary,
        marginTop: theme.spacing.sm,
    },
    statLabel: {
        fontSize: theme.typography.fontSize.xs,
        color: theme.colors.textSecondary,
        marginTop: theme.spacing.xs,
    },
    menuList: {
        backgroundColor: theme.colors.card,
        borderRadius: theme.borderRadius.md,
        overflow: 'hidden',
    },
    menuItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: theme.spacing.md,
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.border,
    },
    menuItemLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    menuItemText: {
        fontSize: theme.typography.fontSize.md,
        color: theme.colors.text,
        marginLeft: theme.spacing.md,
    },
    logoutSection: {
        marginTop: theme.spacing.lg,
        marginBottom: theme.spacing.xl,
    },
    appInfo: {
        alignItems: 'center',
        paddingVertical: theme.spacing.lg,
    },
    appInfoText: {
        fontSize: theme.typography.fontSize.xs,
        color: theme.colors.textMuted,
        marginBottom: 4,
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

export default ProfileScreen;
