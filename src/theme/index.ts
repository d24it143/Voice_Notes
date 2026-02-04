// Theme colors matching the VoiceNotes design
// Theme colors matching the VoiceNotes design
export const darkColors = {
  // Primary colors
  background: '#0A2F2F',
  backgroundLight: '#1A3F3F',
  backgroundDark: '#051F1F',

  // Accent colors
  primary: '#00FFD1',
  primaryDark: '#00CCA8',
  primaryLight: '#33FFD9',

  // Text colors
  text: '#FFFFFF',
  textSecondary: '#A0B5B5',
  textMuted: '#6B8080',

  // UI colors
  card: '#1A3F3F',
  cardHover: '#234F4F',
  border: '#2A4F4F',
  error: '#FF4D4D',
  success: '#00FF88',
  warning: '#FFB800',

  // Glassmorphism
  glassBackground: 'rgba(26, 63, 63, 0.6)',
  glassBackgroundLight: 'rgba(26, 63, 63, 0.4)',
  glassBorder: 'rgba(0, 255, 209, 0.2)',
};

export const lightColors = {
  // Primary colors
  background: '#F5F9F9',
  backgroundLight: '#E8F2F2',
  backgroundDark: '#D1E6E6',

  // Accent colors
  primary: '#00A88A',
  primaryDark: '#007A63',
  primaryLight: '#00D6B0',

  // Text colors
  text: '#0A2F2F',
  textSecondary: '#4A6F6F',
  textMuted: '#6B8080',

  // UI colors
  card: '#FFFFFF',
  cardHover: '#F0F5F5',
  border: '#E0EAE9',
  error: '#E63946',
  success: '#2A9D8F',
  warning: '#F4A261',

  // Glassmorphism
  glassBackground: 'rgba(255, 255, 255, 0.8)',
  glassBackgroundLight: 'rgba(255, 255, 255, 0.6)',
  glassBorder: 'rgba(0, 168, 138, 0.2)',
};

// Default to dark colors for backward compatibility, but export both
export const colors = darkColors;

export const getColors = (mode: 'light' | 'dark' = 'dark') => {
  return mode === 'light' ? lightColors : darkColors;
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  xxxl: 64,
};

export const borderRadius = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
};

export const typography = {
  fontFamily: {
    regular: 'System',
    medium: 'System',
    bold: 'System',
  },
  fontSize: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 24,
    xxl: 32,
    xxxl: 48,
  },
  lineHeight: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.8,
  },
};

export const shadows = {
  small: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  large: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },
  glow: {
    shadowColor: '#00FFD1',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
};

export const getTheme = (mode: 'light' | 'dark' = 'dark') => {
  const currentColors = getColors(mode);
  return {
    colors: currentColors,
    spacing,
    borderRadius,
    typography,
    shadows,
    glassmorphism: {
      card: {
        backgroundColor: currentColors.glassBackground,
        borderRadius: borderRadius.lg,
        borderWidth: 1,
        borderColor: currentColors.glassBorder,
        overflow: 'hidden' as const,
      },
      cardLight: {
        backgroundColor: currentColors.glassBackgroundLight,
        borderRadius: borderRadius.lg,
        borderWidth: 1,
        borderColor: currentColors.glassBorder,
        overflow: 'hidden' as const,
      },
    }
  };
};

export const theme = getTheme('dark');

export default theme;
