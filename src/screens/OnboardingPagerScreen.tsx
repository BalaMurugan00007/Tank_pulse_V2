import React, { useRef, useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Dimensions, Animated } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTheme, SPACING, FONT_SIZE, BORDER_RADIUS, PALETTE } from '../constants/theme';
import Svg, { Rect, Circle, Defs, LinearGradient, Stop, Path } from 'react-native-svg';
import { ShieldCheck, CalendarClock, Bell, MapPin, Camera, Check, Shield, Activity } from 'lucide-react-native';

const { width, height } = Dimensions.get('window');

// --- Slide Components ---

const WelcomeSlide = ({ colors }: any) => (
    <View style={styles.slideContent}>
        <View style={styles.imageContainer}>
            <Svg width={200} height={240} viewBox="0 0 200 240">
                <Defs>
                    <LinearGradient id="waterGrad" x1="0" y1="0" x2="0" y2="1">
                        <Stop offset="0" stopColor={colors.primary} stopOpacity="0.8" />
                        <Stop offset="1" stopColor={colors.primary} stopOpacity="0.4" />
                    </LinearGradient>
                </Defs>
                <Rect x="40" y="50" width="120" height="150" rx="20" stroke={colors.primary} strokeWidth="4" fill="none" />
                <Rect x="44" y="100" width="112" height="96" rx="16" fill="url(#waterGrad)" />
                <Rect x="44" y="100" width="112" height="10" fill={colors.primary} opacity={0.5} />
                <Rect x="70" y="35" width="60" height="15" rx="7.5" fill={colors.surfaceHighlight} />
                <Circle cx="180" cy="80" r="6" stroke={colors.primary} strokeWidth="2" fill="none" opacity="0.8" />
                <Circle cx="180" cy="100" r="10" stroke={colors.primary} strokeWidth="2" fill="none" />
                <Circle cx="180" cy="125" r="8" stroke={colors.primary} strokeWidth="2" fill="none" opacity="0.6" />
            </Svg>
        </View>
        <View style={styles.textContainer}>
            <Text style={[styles.title, { color: colors.text }]}>Welcome to TankPulse</Text>
            <Text style={[styles.description, { color: colors.textSecondary }]}>
                Your intelligent water tank companion. Monitor water levels, track health, and schedule services.
            </Text>
        </View>
    </View>
);

const StatusSlide = ({ colors }: any) => (
    <View style={styles.slideContent}>
        <View style={styles.imageContainer}>
            <View style={[styles.deviceFrame, { borderColor: colors.border, backgroundColor: colors.surface }]}>
                <View style={styles.liveBadge}><View style={styles.liveDot} /><Text style={styles.liveText}>LIVE</Text></View>
                <View style={[styles.tankContainer, { borderColor: colors.primary }]}>
                    <View style={[styles.waterLevel, { backgroundColor: colors.primary, height: '72%' }]} />
                    <Text style={styles.percentageText}>72%</Text>
                </View>
                <View style={styles.statusRow}>
                    <View style={[styles.statusDot, { backgroundColor: colors.primary }]} />
                    <View style={[styles.statusLine, { backgroundColor: colors.border }]} />
                    <View style={[styles.statusDot, { backgroundColor: PALETTE.secondary }]} />
                    <View style={[styles.statusLine, { backgroundColor: colors.border }]} />
                </View>
            </View>
        </View>
        <View style={styles.textContainer}>
            <Text style={[styles.title, { color: colors.text }]}>Real-Time Status</Text>
            <Text style={[styles.description, { color: colors.textSecondary }]}>
                Monitor your water tank level, motor status, and IoT sensor health - all updated in real-time.
            </Text>
        </View>
    </View>
);

const HealthSlide = ({ colors }: any) => (
    <View style={styles.slideContent}>
        <View style={styles.imageContainer}>
            <View style={styles.cardsWrapper}>
                <View style={[styles.card, styles.cardLeft, { backgroundColor: colors.surface, borderColor: colors.primary }]}>
                    <View style={[styles.iconCircle, { backgroundColor: 'rgba(0, 209, 255, 0.1)' }]}>
                        <ShieldCheck size={32} color={colors.primary} />
                    </View>
                    <Text style={[styles.cardTitle, { color: colors.text }]}>Water Health</Text>
                    <View style={[styles.statusBadge, { backgroundColor: 'rgba(52, 199, 89, 0.15)' }]}>
                        <View style={[styles.statusDot, { backgroundColor: PALETTE.success }]} />
                        <Text style={[styles.statusText, { color: PALETTE.success }]}>Good</Text>
                    </View>
                </View>
                <View style={[styles.card, styles.cardRight, { backgroundColor: colors.surfaceHighlight }]}>
                    <View style={[styles.iconCircle, { backgroundColor: 'rgba(0, 122, 255, 0.1)' }]}>
                        <CalendarClock size={32} color={colors.primary} />
                    </View>
                    <Text style={[styles.cardTitle, { color: colors.text }]}>Easy Booking</Text>
                    <Text style={[styles.cardSubtitle, { color: colors.textSecondary }]}>Book in minutes</Text>
                </View>
            </View>
        </View>
        <View style={styles.textContainer}>
            <Text style={[styles.title, { color: colors.text }]}>Health & Service</Text>
            <Text style={[styles.description, { color: colors.textSecondary }]}>
                Get AI-powered water quality insights and book professional cleaning services with just a few taps.
            </Text>
        </View>
    </View>
);

const PermissionItem = ({ icon: Icon, title, desc, col }: any) => (
    <View style={[styles.permissionItem, { backgroundColor: col.surface }]}>
        <View style={styles.permissionLeft}>
            <View style={[styles.iconContainer, { backgroundColor: col.surfaceHighlight }]}>
                <Icon size={24} color={PALETTE.secondary} />
            </View>
            <View style={{ flex: 1, paddingRight: 8 }}>
                <Text style={[styles.itemTitle, { color: col.text }]}>{title}</Text>
                <Text style={[styles.itemDesc, { color: col.textSecondary }]}>{desc}</Text>
            </View>
        </View>
        <View style={[styles.checkCircle, { backgroundColor: col.primary }]}>
            <Check size={14} color={col.white} />
        </View>
    </View>
);

const PermissionsSlide = ({ colors }: any) => (
    <View style={styles.slideContent}>
        <View style={styles.imageContainer}>
            <View style={{ gap: 12, width: '100%', paddingHorizontal: SPACING.m }}>
                <PermissionItem icon={({ size }: any) => <Bell size={size} color="#FFD60A" />} title="Notifications" desc="Get alerts for tank levels" col={colors} />
                <PermissionItem icon={({ size }: any) => <MapPin size={size} color="#FF3B30" />} title="Location" desc="For accurate service delivery" col={colors} />
                <PermissionItem icon={({ size }: any) => <Camera size={size} color="#8E8E93" />} title="Camera" desc="Scan QR codes to connect" col={colors} />
            </View>
        </View>
        <View style={styles.textContainer}>
            <Text style={[styles.title, { color: colors.text }]}>Permissions</Text>
            <Text style={[styles.description, { color: colors.textSecondary }]}>
                We need access to a few things to provide the best experience.
            </Text>
        </View>
    </View>
);

// --- Main Pager Component ---

const OnboardingPagerScreen = () => {
    const { colors } = useTheme();
    const navigation = useNavigation<any>();
    const [activeIndex, setActiveIndex] = useState(0);
    const flatListRef = useRef<FlatList>(null);
    const slideAnim = useRef(new Animated.Value(0)).current;

    const slides = [
        { id: 'welcome', component: <WelcomeSlide colors={colors} /> },
        { id: 'status', component: <StatusSlide colors={colors} /> },
        { id: 'health', component: <HealthSlide colors={colors} /> },
        { id: 'permissions', component: <PermissionsSlide colors={colors} /> },
    ];

    const handleNext = () => {
        if (activeIndex < slides.length - 1) {
            flatListRef.current?.scrollToIndex({ index: activeIndex + 1 });
        } else {
            navigation.navigate('Register');
        }
    };

    const handleSkip = () => {
        navigation.navigate('Register');
    };

    const onViewableItemsChanged = useRef(({ viewableItems }: any) => {
        if (viewableItems.length > 0) {
            setActiveIndex(viewableItems[0].index);
        }
    }).current;

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            {/* Carousel */}
            <FlatList
                ref={flatListRef}
                data={slides}
                keyExtractor={(item) => item.id}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                onViewableItemsChanged={onViewableItemsChanged}
                viewabilityConfig={{ itemVisiblePercentThreshold: 50 }}
                renderItem={({ item }) => (
                    <View style={{ width, flex: 1 }}>
                        {item.component}
                    </View>
                )}
            />

            {/* Static Footer */}
            <View style={styles.footer}>
                {/* Pagination Dots */}
                <View style={styles.paginationContainer}>
                    {slides.map((_, index) => (
                        <View
                            key={index}
                            style={[
                                styles.dot,
                                { backgroundColor: colors.border },
                                index === activeIndex && [styles.dotActive, { backgroundColor: colors.primary }]
                            ]}
                        />
                    ))}
                </View>

                {/* Buttons */}
                <View style={styles.buttonContainer}>
                    <TouchableOpacity
                        style={[styles.primaryButton, { backgroundColor: colors.primary }]}
                        onPress={handleNext}
                    >
                        <Text style={[styles.primaryButtonText, { color: colors.primaryButtonText }]}>
                            {activeIndex === slides.length - 1 ? "Allow & Continue" : "Next"}
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.secondaryButton}
                        onPress={handleSkip}
                    >
                        <Text style={[styles.secondaryButtonText, { color: colors.textSecondary }]}>
                            {activeIndex === slides.length - 1 ? "Maybe Later" : "Skip"}
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    slideContent: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingBottom: 100, // Space for footer
    },
    imageContainer: {
        flex: 0.6,
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
    },
    textContainer: {
        flex: 0.2, // Text area
        alignItems: 'center',
        paddingHorizontal: SPACING.l,
    },
    title: {
        fontSize: FONT_SIZE.xxl,
        fontWeight: 'bold',
        marginBottom: SPACING.m,
        textAlign: 'center',
    },
    description: {
        fontSize: FONT_SIZE.m,
        textAlign: 'center',
        lineHeight: 24,
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: SPACING.l,
        paddingBottom: SPACING.xl,
        backgroundColor: 'transparent', // Or semi-transparent if needed
    },
    paginationContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginBottom: SPACING.l,
        gap: SPACING.s,
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
    },
    dotActive: {
        width: 24,
        height: 8,
        borderRadius: 4,
    },
    buttonContainer: {
        gap: SPACING.m,
    },
    primaryButton: {
        paddingVertical: SPACING.m,
        borderRadius: BORDER_RADIUS.l,
        alignItems: 'center',
        justifyContent: 'center',
    },
    primaryButtonText: {
        fontSize: FONT_SIZE.l,
        fontWeight: '600',
    },
    secondaryButton: {
        paddingVertical: SPACING.s,
        alignItems: 'center',
        justifyContent: 'center',
    },
    secondaryButtonText: {
        fontSize: FONT_SIZE.m,
        fontWeight: '500',
    },

    // --- Styles from previous screens (Consolidated) ---
    deviceFrame: {
        width: width * 0.6,
        height: width * 0.75,
        borderWidth: 1,
        borderRadius: BORDER_RADIUS.xl,
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
    },
    liveBadge: {
        position: 'absolute',
        top: -12, right: -12,
        backgroundColor: PALETTE.primary,
        flexDirection: 'row', alignItems: 'center',
        paddingHorizontal: SPACING.s, paddingVertical: 4,
        borderRadius: BORDER_RADIUS.round,
    },
    liveDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#FFF', marginRight: 4 },
    liveText: { color: '#FFF', fontSize: FONT_SIZE.xs, fontWeight: 'bold' },
    tankContainer: {
        width: 100, height: 140,
        borderWidth: 2, borderRadius: BORDER_RADIUS.l,
        overflow: 'hidden', justifyContent: 'center', alignItems: 'center',
        marginBottom: SPACING.l,
    },
    waterLevel: { position: 'absolute', bottom: 0, left: 0, right: 0, opacity: 0.3 },
    percentageText: { fontSize: FONT_SIZE.xxl, fontWeight: 'bold', color: '#FFF', zIndex: 10 },
    statusRow: { flexDirection: 'row', gap: SPACING.xs, marginTop: SPACING.s },
    statusDot: { width: 8, height: 8, borderRadius: 4 },
    statusLine: { width: 30, height: 2, borderRadius: 1 },

    cardsWrapper: { flexDirection: 'row', height: 200, width: width - SPACING.l * 2, justifyContent: 'center', alignItems: 'center' },
    card: { width: 140, height: 170, borderRadius: BORDER_RADIUS.xl, padding: SPACING.m, alignItems: 'center', justifyContent: 'center', shadowColor: "#000", shadowOpacity: 0.3, shadowRadius: 4, elevation: 5 },
    cardLeft: { marginRight: -20, borderWidth: 1, zIndex: 2, transform: [{ rotate: '-5deg' }] },
    cardRight: { marginLeft: 10, zIndex: 1, marginTop: 40 },
    iconCircle: { width: 50, height: 50, borderRadius: 25, alignItems: 'center', justifyContent: 'center', marginBottom: SPACING.m },
    cardTitle: { fontSize: FONT_SIZE.m, fontWeight: 'bold', marginBottom: SPACING.xs, textAlign: 'center' },
    cardSubtitle: { fontSize: FONT_SIZE.xs, textAlign: 'center' },
    statusBadge: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: SPACING.s, paddingVertical: 4, borderRadius: BORDER_RADIUS.round, marginTop: SPACING.xs },
    statusText: { fontSize: FONT_SIZE.xs, fontWeight: '600' },

    permissionItem: { flexDirection: 'row', alignItems: 'center', padding: SPACING.m, borderRadius: BORDER_RADIUS.l },
    permissionLeft: { flexDirection: 'row', flex: 1, gap: SPACING.m, alignItems: 'center' },
    iconContainer: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
    itemTitle: { fontSize: FONT_SIZE.m, fontWeight: 'bold', marginBottom: 2 },
    itemDesc: { fontSize: FONT_SIZE.xs },
    checkCircle: { width: 24, height: 24, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
});

export default OnboardingPagerScreen;
