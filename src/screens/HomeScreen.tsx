import React, { useState, useEffect, useRef } from 'react';
import {
    View, Text, StyleSheet, TouchableOpacity, ScrollView,
    Alert, Dimensions, Animated
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAuthStore } from '../store/authStore';
import { useTheme, SPACING, FONT_SIZE, BORDER_RADIUS, PALETTE, SHADOWS } from '../constants/theme';
import {
    Menu, Bell, Power, Droplet, ShieldPlus, ChevronRight,
    Activity, Calendar, Zap, Wifi, WifiOff, ThermometerSun, Timer
} from 'lucide-react-native';
import Svg, { Defs, LinearGradient, Stop, Rect, Circle as SvgCircle } from 'react-native-svg';
import SidebarMenu from '../components/SidebarMenu';
import auth from '@react-native-firebase/auth';
import database from '@react-native-firebase/database';

const { width } = Dimensions.get('window');
const TANK_SIZE = width * 0.52;

const HomeScreen = () => {
    const { colors } = useTheme();
    const navigation = useNavigation<any>();
    const { user } = useAuthStore();
    const [isMenuVisible, setMenuVisible] = useState(false);

    // Simulations / State
    const [waterLevel, setWaterLevel] = useState(78);
    const [isIotOnline, setIsIotOnline] = useState(false);
    const [lastSynced, setLastSynced] = useState('0 mins ago');
    const [motorStatus, setMotorStatus] = useState<'ON' | 'OFF' | 'Standby'>('Standby');
    const [waterHealth, setWaterHealth] = useState('Good');
    const [deviceId, setDeviceId] = useState<string | null>(null);

    // Animations
    const pulseAnim = useRef(new Animated.Value(1)).current;
    const fadeAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        // Fade in content
        Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 800,
            useNativeDriver: true,
        }).start();

        // Pulse animation for IoT dot
        Animated.loop(
            Animated.sequence([
                Animated.timing(pulseAnim, { toValue: 1.4, duration: 1000, useNativeDriver: true }),
                Animated.timing(pulseAnim, { toValue: 1, duration: 1000, useNativeDriver: true }),
            ])
        ).start();
    }, []);

    // Fetch user's devices
    useEffect(() => {
        const firebaseUser = auth().currentUser;
        if (!firebaseUser) return;

        const onDeviceChange = database()
            .ref(`users/${firebaseUser.uid}/devices`)
            .on('value', snapshot => {
                if (snapshot.exists()) {
                    const devices = snapshot.val();
                    const id = Object.keys(devices)[0];
                    setDeviceId(id);

                    const lastSeen = devices[id].lastSeen || 0;
                    const now = Date.now();
                    const fiveMinutes = 5 * 60 * 1000;
                    const isOnline = (now - lastSeen) < fiveMinutes;
                    setIsIotOnline(isOnline);

                } else {
                    setDeviceId(null);
                    setIsIotOnline(false);
                }
            });

        return () => database().ref(`users/${firebaseUser.uid}/devices`).off('value', onDeviceChange);
    }, []);

    // Listen for real-time readings
    useEffect(() => {
        if (!deviceId) return;

        const firebaseUser = auth().currentUser;
        if (!firebaseUser) return;

        const path = `users/${firebaseUser.uid}/devices/${deviceId}/readings`;

        const onReadingChange = database()
            .ref(path)
            .orderByKey()
            .limitToLast(1)
            .on('child_added', snapshot => {
                if (snapshot.exists()) {
                    const data = snapshot.val();
                    const depth = parseFloat(data.depth) || 0;
                    setWaterLevel(Number(depth.toFixed(0)));
                    setIsIotOnline(true);
                    setLastSynced('Just now');
                }
            }, error => {
                console.error('FIREBASE READING ERROR:', error);
            });

        return () => {
            if (firebaseUser && deviceId) {
                database().ref(path).off('child_added', onReadingChange);
            }
        };
    }, [deviceId]);

    const diagnostics = {
        lastClean: 'Oct 12',
        nextDue: '14 Days',
        stability: 'Stable'
    };

    const handleServiceBook = () => {
        navigation.navigate('SelectService');
    };

    const toggleMotor = () => {
        if (motorStatus === 'Standby' || motorStatus === 'OFF') {
            setMotorStatus('ON');
            Alert.alert("Motor", "Motor switched ON via IoT.");
        } else {
            setMotorStatus('OFF');
            Alert.alert("Motor", "Motor switched OFF.");
        }
    };

    const getGreeting = () => {
        const hour = new Date().getHours();
        if (hour < 12) return 'Good Morning';
        if (hour < 18) return 'Good Afternoon';
        return 'Good Evening';
    };

    const getWaterColor = () => {
        if (waterLevel > 60) return PALETTE.primary;
        if (waterLevel > 30) return PALETTE.warning;
        return PALETTE.error;
    };

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => setMenuVisible(true)} style={styles.menuBtn}>
                    <Menu size={22} color={colors.text} />
                </TouchableOpacity>

                <View style={styles.headerCenter}>
                    <View style={styles.logoRow}>
                        <Droplet size={18} color={PALETTE.primary} />
                        <Text style={[styles.appTitle, { color: colors.text }]}>TANKPULSE</Text>
                    </View>
                </View>

                <TouchableOpacity
                    style={[styles.notificationBtn, { backgroundColor: colors.surface }]}
                    onPress={() => Alert.alert("Notifications", "No new alerts")}
                >
                    <Bell size={20} color={colors.text} />
                    <View style={styles.badge} />
                </TouchableOpacity>
            </View>

            <Animated.ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
                style={{ opacity: fadeAnim }}
            >
                {/* Greeting */}
                <View style={styles.greetingSection}>
                    <Text style={[styles.greeting, { color: colors.textSecondary }]}>{getGreeting()},</Text>
                    <Text style={[styles.userName, { color: colors.text }]}>
                        {user?.firstName || 'User'} 👋
                    </Text>
                </View>

                {/* Tank Visualization */}
                <View style={styles.tankSection}>
                    {/* Outer glow ring */}
                    <View style={[styles.tankGlow, { borderColor: `${getWaterColor()}20` }]}>
                        <View style={[styles.tankContainer, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                            {/* Water SVG Fill */}
                            <Svg height="100%" width="100%" style={StyleSheet.absoluteFill}>
                                <Defs>
                                    <LinearGradient id="waterGrad" x1="0" y1="0" x2="0" y2="1">
                                        <Stop offset="0" stopColor={getWaterColor()} stopOpacity="0.9" />
                                        <Stop offset="0.5" stopColor={getWaterColor()} stopOpacity="0.5" />
                                        <Stop offset="1" stopColor={PALETTE.primaryDark} stopOpacity="0.2" />
                                    </LinearGradient>
                                </Defs>
                                <Rect
                                    x="0"
                                    y={`${100 - waterLevel}%`}
                                    width="100%"
                                    height={`${waterLevel}%`}
                                    fill="url(#waterGrad)"
                                    rx="24"
                                />
                            </Svg>

                            {/* Ruler Marks */}
                            <View style={styles.rulerContainer}>
                                {[100, 80, 60, 40, 20, 0].map((v, i) => (
                                    <View key={i} style={styles.rulerRow}>
                                        <Text style={[styles.rulerText, { color: 'rgba(255,255,255,0.3)' }]}>{v}</Text>
                                        <View style={[styles.rulerMark, { backgroundColor: 'rgba(255,255,255,0.15)' }]} />
                                    </View>
                                ))}
                            </View>

                            {/* Center Text */}
                            <View style={styles.tankTextContainer}>
                                <Text style={[styles.waterLabel, { color: 'rgba(255,255,255,0.5)' }]}>WATER LEVEL</Text>
                                <Text style={[styles.waterValue, { color: '#fff' }]}>{waterLevel}
                                    <Text style={styles.waterPercent}>%</Text>
                                </Text>
                                <View style={[styles.capacityPill, { backgroundColor: 'rgba(255,255,255,0.1)' }]}>
                                    <Text style={[styles.capacityText, { color: 'rgba(255,255,255,0.6)' }]}>780 / 1000 L</Text>
                                </View>
                            </View>
                        </View>
                    </View>

                    {/* IoT Status */}
                    <View style={styles.iotStatusContainer}>
                        <View style={[styles.iotBadge, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                            <Animated.View style={[
                                styles.pulseDot,
                                {
                                    backgroundColor: isIotOnline ? PALETTE.success : PALETTE.error,
                                    transform: [{ scale: pulseAnim }],
                                    opacity: pulseAnim.interpolate({ inputRange: [1, 1.4], outputRange: [0.6, 0] }),
                                }
                            ]} />
                            <View style={[styles.statusDot, { backgroundColor: isIotOnline ? PALETTE.success : PALETTE.error }]} />
                            {isIotOnline
                                ? <Wifi size={14} color={PALETTE.success} style={{ marginRight: 4 }} />
                                : <WifiOff size={14} color={PALETTE.error} style={{ marginRight: 4 }} />
                            }
                            <Text style={[styles.iotText, { color: colors.text }]}>
                                IoT {isIotOnline ? 'Online' : 'Offline'}
                            </Text>
                        </View>
                        <Text style={[styles.syncText, { color: colors.textTertiary }]}>Synced {lastSynced}</Text>
                    </View>
                </View>

                {/* Quick Stats */}
                <View style={styles.cardsRow}>
                    {/* Motor Control */}
                    <TouchableOpacity
                        style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}
                        onPress={toggleMotor}
                        activeOpacity={0.7}
                    >
                        <View style={styles.cardTop}>
                            <View style={[styles.iconBox, {
                                backgroundColor: motorStatus === 'ON' ? 'rgba(0, 230, 118, 0.12)' : 'rgba(0, 209, 255, 0.1)'
                            }]}>
                                <Power size={20} color={motorStatus === 'ON' ? PALETTE.success : PALETTE.primary} />
                            </View>
                            <View style={[styles.statusTag, {
                                backgroundColor: motorStatus === 'ON' ? 'rgba(0, 230, 118, 0.15)' : 'rgba(142,142,147,0.15)'
                            }]}>
                                <View style={[styles.miniDot, {
                                    backgroundColor: motorStatus === 'ON' ? PALETTE.success : colors.textTertiary
                                }]} />
                                <Text style={[styles.statusTagText, {
                                    color: motorStatus === 'ON' ? PALETTE.success : colors.textSecondary
                                }]}>
                                    {motorStatus}
                                </Text>
                            </View>
                        </View>
                        <Text style={[styles.cardLabel, { color: colors.textSecondary }]}>Motor Control</Text>
                        <Text style={[styles.cardValue, { color: colors.text }]}>
                            {motorStatus === 'ON' ? 'Running' : motorStatus === 'Standby' ? 'Standby' : 'Stopped'}
                        </Text>
                    </TouchableOpacity>

                    {/* Water Health */}
                    <TouchableOpacity
                        style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}
                        activeOpacity={0.7}
                    >
                        <View style={styles.cardTop}>
                            <View style={[styles.iconBox, { backgroundColor: 'rgba(0, 230, 118, 0.12)' }]}>
                                <Droplet size={20} color={PALETTE.success} />
                            </View>
                        </View>
                        <Text style={[styles.cardLabel, { color: colors.textSecondary }]}>Water Health</Text>
                        <Text style={[styles.cardValue, { color: PALETTE.success }]}>{waterHealth}</Text>
                        <TouchableOpacity style={styles.cardLink}>
                            <Text style={[styles.cardLinkText, { color: PALETTE.primary }]}>AI Analysis</Text>
                            <ChevronRight size={14} color={PALETTE.primary} />
                        </TouchableOpacity>
                    </TouchableOpacity>
                </View>

                {/* Service CTA */}
                <TouchableOpacity
                    style={[styles.serviceButton]}
                    onPress={handleServiceBook}
                    activeOpacity={0.85}
                >
                    <View style={styles.serviceBtnInner}>
                        <View style={styles.serviceBtnLeft}>
                            <View style={styles.serviceBtnIcon}>
                                <ShieldPlus size={22} color="#fff" />
                            </View>
                            <View>
                                <Text style={styles.serviceButtonText}>Book Tank Service</Text>
                                <Text style={styles.serviceButtonSub}>Cleaning • Inspection • More</Text>
                            </View>
                        </View>
                        <View style={styles.serviceArrow}>
                            <ChevronRight size={20} color="#fff" />
                        </View>
                    </View>
                </TouchableOpacity>

                {/* Diagnostics */}
                <View style={styles.sectionHeader}>
                    <Activity size={16} color={PALETTE.primary} />
                    <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>DIAGNOSTICS</Text>
                </View>

                <View style={styles.diagnosticsRow}>
                    <View style={[styles.diagCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                        <Calendar size={18} color={PALETTE.primary} style={{ marginBottom: 8 }} />
                        <Text style={[styles.diagLabel, { color: colors.textTertiary }]}>LAST CLEAN</Text>
                        <Text style={[styles.diagValue, { color: colors.text }]}>{diagnostics.lastClean}</Text>
                    </View>
                    <View style={[styles.diagCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                        <Timer size={18} color={PALETTE.warning} style={{ marginBottom: 8 }} />
                        <Text style={[styles.diagLabel, { color: colors.textTertiary }]}>NEXT DUE</Text>
                        <Text style={[styles.diagValue, { color: PALETTE.warning }]}>{diagnostics.nextDue}</Text>
                    </View>
                    <View style={[styles.diagCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                        <Activity size={18} color={PALETTE.success} style={{ marginBottom: 8 }} />
                        <Text style={[styles.diagLabel, { color: colors.textTertiary }]}>STABILITY</Text>
                        <Text style={[styles.diagValue, { color: PALETTE.success }]}>{diagnostics.stability}</Text>
                    </View>
                </View>

                {/* Quick Actions */}
                <View style={styles.sectionHeader}>
                    <Zap size={16} color={PALETTE.primary} />
                    <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>QUICK ACTIONS</Text>
                </View>

                <View style={styles.quickActionsRow}>
                    <TouchableOpacity style={[styles.quickAction, { backgroundColor: colors.surface, borderColor: colors.border }]}
                        onPress={() => navigation.navigate('History')}>
                        <View style={[styles.qaIcon, { backgroundColor: 'rgba(108, 92, 231, 0.12)' }]}>
                            <Calendar size={20} color={PALETTE.secondary} />
                        </View>
                        <Text style={[styles.qaText, { color: colors.text }]}>History</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={[styles.quickAction, { backgroundColor: colors.surface, borderColor: colors.border }]}
                        onPress={() => navigation.navigate('Subscription')}>
                        <View style={[styles.qaIcon, { backgroundColor: 'rgba(255, 107, 107, 0.12)' }]}>
                            <Zap size={20} color={PALETTE.accent} />
                        </View>
                        <Text style={[styles.qaText, { color: colors.text }]}>Plans</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={[styles.quickAction, { backgroundColor: colors.surface, borderColor: colors.border }]}
                        onPress={() => navigation.navigate('Settings')}>
                        <View style={[styles.qaIcon, { backgroundColor: 'rgba(0, 209, 255, 0.1)' }]}>
                            <ThermometerSun size={20} color={PALETTE.primary} />
                        </View>
                        <Text style={[styles.qaText, { color: colors.text }]}>Alerts</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={[styles.quickAction, { backgroundColor: colors.surface, borderColor: colors.border }]}
                        onPress={() => navigation.navigate('HelpSupport')}>
                        <View style={[styles.qaIcon, { backgroundColor: 'rgba(0, 230, 118, 0.12)' }]}>
                            <Activity size={20} color={PALETTE.success} />
                        </View>
                        <Text style={[styles.qaText, { color: colors.text }]}>Support</Text>
                    </TouchableOpacity>
                </View>

                <View style={{ height: SPACING.xxl }} />
            </Animated.ScrollView>

            <SidebarMenu visible={isMenuVisible} onClose={() => setMenuVisible(false)} />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: SPACING.xxl,
    },
    // Header
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: SPACING.l,
        paddingTop: SPACING.m,
        paddingBottom: SPACING.s,
    },
    menuBtn: {
        width: 40,
        height: 40,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerCenter: {
        alignItems: 'center',
    },
    logoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    appTitle: {
        fontSize: FONT_SIZE.m,
        fontWeight: '800',
        letterSpacing: 3,
    },
    notificationBtn: {
        width: 40,
        height: 40,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
    },
    badge: {
        position: 'absolute',
        top: 8,
        right: 8,
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: PALETTE.error,
    },
    scrollContent: {
        paddingHorizontal: SPACING.l,
        paddingBottom: SPACING.xl,
    },

    // Greeting
    greetingSection: {
        marginBottom: SPACING.l,
        marginTop: SPACING.s,
    },
    greeting: {
        fontSize: FONT_SIZE.s,
        marginBottom: 2,
    },
    userName: {
        fontSize: FONT_SIZE.xxl,
        fontWeight: 'bold',
    },

    // Tank
    tankSection: {
        alignItems: 'center',
        marginBottom: SPACING.l,
    },
    tankGlow: {
        borderWidth: 2,
        borderRadius: 34,
        padding: 6,
        marginBottom: SPACING.m,
    },
    tankContainer: {
        width: TANK_SIZE,
        height: TANK_SIZE * 1.2,
        borderRadius: 28,
        overflow: 'hidden',
        borderWidth: 1,
        position: 'relative',
        ...SHADOWS.card,
    },
    rulerContainer: {
        position: 'absolute',
        right: 10,
        top: SPACING.m,
        bottom: SPACING.m,
        justifyContent: 'space-between',
        zIndex: 2,
    },
    rulerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    rulerText: {
        fontSize: 9,
        fontWeight: '600',
    },
    rulerMark: {
        width: 8,
        height: 1.5,
        borderRadius: 1,
    },
    tankTextContainer: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 3,
    },
    waterLabel: {
        fontSize: FONT_SIZE.xs,
        fontWeight: '700',
        letterSpacing: 2,
        marginBottom: 4,
    },
    waterValue: {
        fontSize: FONT_SIZE.hero,
        fontWeight: '800',
    },
    waterPercent: {
        fontSize: FONT_SIZE.xxl,
        fontWeight: '400',
    },
    capacityPill: {
        marginTop: 6,
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: BORDER_RADIUS.round,
    },
    capacityText: {
        fontSize: FONT_SIZE.xs,
        fontWeight: '600',
    },

    // IoT
    iotStatusContainer: {
        alignItems: 'center',
    },
    iotBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: SPACING.m,
        paddingVertical: 8,
        borderRadius: BORDER_RADIUS.round,
        borderWidth: 1,
        marginBottom: 4,
    },
    pulseDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        position: 'absolute',
        left: SPACING.m,
    },
    statusDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        marginRight: 6,
    },
    iotText: {
        fontSize: FONT_SIZE.s,
        fontWeight: '600',
    },
    syncText: {
        fontSize: FONT_SIZE.xs,
    },

    // Cards
    cardsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: SPACING.l,
    },
    card: {
        width: '48%',
        padding: SPACING.m,
        borderRadius: BORDER_RADIUS.xl,
        borderWidth: 1,
        minHeight: 150,
        justifyContent: 'space-between',
    },
    cardTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: SPACING.m,
    },
    iconBox: {
        width: 40,
        height: 40,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    statusTag: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: BORDER_RADIUS.round,
        gap: 4,
    },
    miniDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
    },
    statusTagText: {
        fontSize: 10,
        fontWeight: '700',
    },
    cardLabel: {
        fontSize: FONT_SIZE.s,
        marginBottom: 3,
    },
    cardValue: {
        fontSize: FONT_SIZE.xl,
        fontWeight: '800',
    },
    cardLink: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 6,
    },
    cardLinkText: {
        fontSize: FONT_SIZE.xs,
        fontWeight: '700',
    },

    // Service Button
    serviceButton: {
        backgroundColor: PALETTE.primary,
        borderRadius: BORDER_RADIUS.xl,
        marginBottom: SPACING.xl,
        ...SHADOWS.button,
    },
    serviceBtnInner: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: SPACING.m,
    },
    serviceBtnLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    serviceBtnIcon: {
        width: 44,
        height: 44,
        borderRadius: 14,
        backgroundColor: 'rgba(255,255,255,0.2)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    serviceButtonText: {
        color: '#000',
        fontSize: FONT_SIZE.l,
        fontWeight: '800',
    },
    serviceButtonSub: {
        color: 'rgba(0,0,0,0.5)',
        fontSize: FONT_SIZE.xs,
        fontWeight: '500',
        marginTop: 1,
    },
    serviceArrow: {
        width: 36,
        height: 36,
        borderRadius: 12,
        backgroundColor: 'rgba(0,0,0,0.15)',
        justifyContent: 'center',
        alignItems: 'center',
    },

    // Section Header
    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        marginBottom: SPACING.m,
    },
    sectionTitle: {
        fontSize: FONT_SIZE.xs,
        fontWeight: '800',
        letterSpacing: 1.5,
    },

    // Diagnostics
    diagnosticsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: SPACING.xl,
    },
    diagCard: {
        width: '31%',
        padding: SPACING.m,
        borderRadius: BORDER_RADIUS.l,
        alignItems: 'center',
        borderWidth: 1,
    },
    diagLabel: {
        fontSize: 9,
        fontWeight: '700',
        marginBottom: 4,
        letterSpacing: 0.5,
    },
    diagValue: {
        fontSize: FONT_SIZE.l,
        fontWeight: '800',
    },

    // Quick Actions
    quickActionsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    quickAction: {
        width: '23%',
        paddingVertical: SPACING.m,
        borderRadius: BORDER_RADIUS.l,
        alignItems: 'center',
        borderWidth: 1,
        gap: 8,
    },
    qaIcon: {
        width: 44,
        height: 44,
        borderRadius: 14,
        justifyContent: 'center',
        alignItems: 'center',
    },
    qaText: {
        fontSize: FONT_SIZE.xs,
        fontWeight: '600',
    },
});

export default HomeScreen;
