import { useColorScheme } from 'react-native';

export const PALETTE = {
    primary: '#00D1FF',    // Electric Cyan
    primaryDark: '#0095CC',
    primaryGlow: 'rgba(0, 209, 255, 0.15)',
    secondary: '#6C5CE7',  // Purple accent
    accent: '#FF6B6B',     // Coral accent
    success: '#00E676',    // Bright green
    warning: '#FFB300',    // Amber
    error: '#FF3B30',

    white: '#FFFFFF',
    black: '#000000',
    gray100: '#F2F2F7',
    gray200: '#E5E5EA',
    gray300: '#D1D1D6',
    gray400: '#A0A0AB',
    gray500: '#8E8E93',
    gray600: '#636366',
    gray700: '#48484A',
    gray800: '#2C2C2E',
    gray900: '#1C1C1E',

    darkBackground: '#0A0E14',
    darkSurface: '#131820',
    darkSurfaceLight: '#1A2030',
    darkBorder: '#1E2A3A',
};

const LIGHT_THEME = {
    dark: false,
    colors: {
        background: PALETTE.white,
        surface: PALETTE.gray100,
        surfaceHighlight: PALETTE.gray200,
        text: PALETTE.black,
        textSecondary: PALETTE.gray600,
        textTertiary: PALETTE.gray500,
        primary: PALETTE.primaryDark,
        primaryButtonText: PALETTE.white,
        border: PALETTE.gray200,
        icon: PALETTE.gray800,
        cardGlow: 'rgba(0, 0, 0, 0.05)',
    }
};

const DARK_THEME = {
    dark: true,
    colors: {
        background: PALETTE.darkBackground,
        surface: PALETTE.darkSurface,
        surfaceHighlight: PALETTE.darkSurfaceLight,
        text: PALETTE.white,
        textSecondary: PALETTE.gray400,
        textTertiary: PALETTE.gray600,
        primary: PALETTE.primary,
        primaryButtonText: PALETTE.black,
        border: PALETTE.darkBorder,
        icon: PALETTE.gray400,
        cardGlow: 'rgba(0, 209, 255, 0.04)',
    }
};

export const useTheme = () => {
    const scheme = useColorScheme();
    const isDark = true;
    return isDark ? DARK_THEME : LIGHT_THEME;
};

export const SPACING = {
    xs: 4,
    s: 8,
    m: 16,
    l: 24,
    xl: 32,
    xxl: 48,
};

export const FONT_SIZE = {
    xs: 11,
    s: 13,
    m: 15,
    l: 17,
    xl: 20,
    xxl: 26,
    xxxl: 34,
    hero: 48,
};

export const BORDER_RADIUS = {
    s: 6,
    m: 10,
    l: 14,
    xl: 20,
    xxl: 28,
    round: 9999,
};

// Shadows for elevated cards
export const SHADOWS = {
    card: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 12,
        elevation: 6,
    },
    glow: {
        shadowColor: PALETTE.primary,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.2,
        shadowRadius: 20,
        elevation: 8,
    },
    button: {
        shadowColor: PALETTE.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.35,
        shadowRadius: 12,
        elevation: 6,
    },
};
