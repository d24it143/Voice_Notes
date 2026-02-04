import React, { useEffect, useRef } from 'react';
import {
    TouchableOpacity,
    View,
    StyleSheet,
    Animated,
    Easing,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import theme from '../theme';

interface VoiceButtonProps {
    isRecording: boolean;
    onPress: () => void;
    size?: number;
}

const VoiceButton: React.FC<VoiceButtonProps> = ({
    isRecording,
    onPress,
    size = 80,
}) => {
    const pulseAnim = useRef(new Animated.Value(1)).current;
    const rotateAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        if (isRecording) {
            // Pulsing animation
            Animated.loop(
                Animated.sequence([
                    Animated.timing(pulseAnim, {
                        toValue: 1.2,
                        duration: 800,
                        easing: Easing.inOut(Easing.ease),
                        useNativeDriver: true,
                    }),
                    Animated.timing(pulseAnim, {
                        toValue: 1,
                        duration: 800,
                        easing: Easing.inOut(Easing.ease),
                        useNativeDriver: true,
                    }),
                ])
            ).start();

            // Rotating animation
            Animated.loop(
                Animated.timing(rotateAnim, {
                    toValue: 1,
                    duration: 3000,
                    easing: Easing.linear,
                    useNativeDriver: true,
                })
            ).start();
        } else {
            pulseAnim.setValue(1);
            rotateAnim.setValue(0);
        }
    }, [isRecording]);

    const rotate = rotateAnim.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '360deg'],
    });

    return (
        <TouchableOpacity
            onPress={onPress}
            activeOpacity={0.8}
            style={styles.container}
        >
            <Animated.View
                style={[
                    styles.outerCircle,
                    {
                        width: size * 1.4,
                        height: size * 1.4,
                        transform: [{ scale: pulseAnim }, { rotate }],
                    },
                ]}
            >
                <LinearGradient
                    colors={
                        isRecording
                            ? [theme.colors.error, theme.colors.warning]
                            : [theme.colors.primary, theme.colors.primaryDark]
                    }
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={[
                        styles.gradient,
                        { borderRadius: size * 0.7 },
                    ]}
                />
            </Animated.View>

            <View
                style={[
                    styles.innerCircle,
                    {
                        width: size,
                        height: size,
                        borderRadius: size / 2,
                    },
                ]}
            >
                <LinearGradient
                    colors={
                        isRecording
                            ? [theme.colors.error, theme.colors.warning]
                            : [theme.colors.primary, theme.colors.primaryDark]
                    }
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={[
                        styles.gradient,
                        { borderRadius: size / 2 },
                    ]}
                >
                    <Ionicons
                        name={isRecording ? 'stop' : 'mic'}
                        size={size * 0.5}
                        color={theme.colors.background}
                    />
                </LinearGradient>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    outerCircle: {
        position: 'absolute',
        opacity: 0.3,
    },
    innerCircle: {
        ...theme.shadows.large,
    },
    gradient: {
        width: '100%',
        height: '100%',
        alignItems: 'center',
        justifyContent: 'center',
    },
});

export default VoiceButton;
