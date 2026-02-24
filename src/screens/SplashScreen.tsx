import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Animated, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Droplets, Activity } from 'lucide-react-native';
import { useTheme, SPACING, FONT_SIZE } from '../constants/theme';

const { width } = Dimensions.get('window');

const SplashScreen = () => {
    const navigation = useNavigation<any>();
    const { colors, dark } = useTheme();
    const fadeAnim = React.useRef(new Animated.Value(0)).current;
    const scaleAnim = React.useRef(new Animated.Value(0.8)).current;

    useEffect(() => {
        Animated.parallel([
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 1000,
                useNativeDriver: true,
            }),
            Animated.spring(scaleAnim, {
                toValue: 1,
                friction: 6,
                tension: 40,
                useNativeDriver: true,
            }),
        ]).start();

        const timer = setTimeout(() => {
            navigation.replace('OnboardingPager');
        }, 3000);

        return () => clearTimeout(timer);
    }, [navigation, fadeAnim, scaleAnim]);

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            {/* Logo Container */}
            <Animated.View style={[styles.logoContainer, { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }]}>
                <View style={styles.iconWrapper}>
                    <Droplets size={60} color={colors.primary} style={styles.iconBase} />
                    <Activity size={30} color={colors.background} style={styles.iconOverlay} />
                </View>
                <Text style={[styles.appName, { color: colors.text }]}>
                    Tank<Text style={{ color: colors.primary }}>pulse</Text>
                </Text>
            </Animated.View>

            {/* Footer */}
            <Animated.View style={[styles.footer, { opacity: fadeAnim }]}>
                <Text style={[styles.footerText, { color: colors.textSecondary }]}>
                    Developed by
                </Text>
                <Text style={[styles.companyName, { color: colors.primary }]}>
                    Hyrowah technologies
                </Text>
            </Animated.View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    logoContainer: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    iconWrapper: {
        marginBottom: SPACING.m,
        alignItems: 'center',
        justifyContent: 'center',
    },
    iconBase: {
        zIndex: 1,
    },
    iconOverlay: {
        position: 'absolute',
        zIndex: 2,
        top: 25,
    },
    appName: {
        fontSize: FONT_SIZE.xxxl,
        fontWeight: 'bold',
        letterSpacing: 1,
    },
    footer: {
        position: 'absolute',
        bottom: SPACING.xxl,
        alignItems: 'center',
    },
    footerText: {
        fontSize: FONT_SIZE.s,
        marginBottom: 2,
    },
    companyName: {
        fontSize: FONT_SIZE.m,
        fontWeight: '600',
    },
});

export default SplashScreen;
