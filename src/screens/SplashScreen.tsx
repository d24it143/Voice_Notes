import React, { useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Animated,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useDispatch } from 'react-redux';
import { Ionicons } from '@expo/vector-icons';
import { getTheme } from '../theme';
import { RootStackParamList } from '../types';
import authService from '../services/authService';
import storageService from '../services/storageService';
import { loginSuccess } from '../store/slices/authSlice';
import { setTasks } from '../store/slices/tasksSlice';
import { AppDispatch } from '../store';

type SplashScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Splash'>;

interface Props {
    navigation: SplashScreenNavigationProp;
}

const SplashScreen: React.FC<Props> = ({ navigation }) => {
    const dispatch = useDispatch<AppDispatch>();
    // We don't have Redux state yet for theme here reliably during first mount before checkAuth
    // but we can default to dark or try to get from storage
    const theme = getTheme('dark');
    const fadeAnim = React.useRef(new Animated.Value(0)).current;
    const scaleAnim = React.useRef(new Animated.Value(0.8)).current;

    useEffect(() => {
        // Animate logo
        Animated.parallel([
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 800,
                useNativeDriver: true,
            }),
            Animated.spring(scaleAnim, {
                toValue: 1,
                tension: 20,
                friction: 7,
                useNativeDriver: true,
            }),
        ]).start();

        // Check authentication status
        checkAuthStatus();
    }, []);

    const checkAuthStatus = async () => {
        try {
            // Wait minimum 2 seconds for splash screen
            await new Promise(resolve => setTimeout(resolve, 2000));

            const authData = await authService.checkAuth();

            if (authData.isAuthenticated && authData.user && authData.token) {
                // Load persisted data
                const tasks = await storageService.getTasks();

                dispatch(loginSuccess({ user: authData.user, token: authData.token }));
                if (tasks) {
                    dispatch(setTasks(tasks));
                }

                navigation.replace('Main');
            } else {
                navigation.replace('Login');
            }
        } catch (error) {
            console.error('Auth check error:', error);
            navigation.replace('Login');
        }
    };

    const styles = createStyles(theme);

    return (
        <View style={styles.container}>
            <Animated.View
                style={[
                    styles.logoContainer,
                    {
                        opacity: fadeAnim,
                        transform: [{ scale: scaleAnim }],
                    },
                ]}
            >
                <View style={styles.iconContainer}>
                    <Ionicons name="mic" size={80} color={theme.colors.primary} />
                </View>
                <Text style={styles.title}>VOICENOTES</Text>
                <Text style={styles.subtitle}>Voice-Driven Task Management</Text>
            </Animated.View>
        </View>
    );
};

const createStyles = (theme: any) => StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
        alignItems: 'center',
        justifyContent: 'center',
    },
    logoContainer: {
        alignItems: 'center',
    },
    iconContainer: {
        width: 140,
        height: 140,
        borderRadius: 70,
        backgroundColor: theme.colors.card,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: theme.spacing.lg,
        ...theme.shadows.glow,
    },
    title: {
        fontSize: theme.typography.fontSize.xxxl,
        fontWeight: 'bold',
        color: theme.colors.text,
        marginBottom: theme.spacing.sm,
        letterSpacing: 2,
    },
    subtitle: {
        fontSize: theme.typography.fontSize.md,
        color: theme.colors.textSecondary,
    },
});

export default SplashScreen;
