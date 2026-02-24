import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTheme, SPACING, FONT_SIZE, BORDER_RADIUS, PALETTE, SHADOWS } from '../constants/theme';
import { ArrowLeft, ArrowRight, Check, ChevronDown, Shield, Zap, Crown } from 'lucide-react-native';

type PlanId = 'quarterly' | 'bimonthly' | 'annual';

interface Plan {
    id: PlanId;
    name: string;
    price: string;
    period: string;
    description: string;
    features: string[];
    icon: typeof Shield;
    iconColor: string;
    badge?: string;
    recommended?: boolean;
}

const SubscriptionScreen = () => {
    const { colors } = useTheme();
    const navigation = useNavigation<any>();
    const [selectedPlan, setSelectedPlan] = useState<PlanId>('bimonthly');

    const plans: Plan[] = [
        {
            id: 'quarterly',
            name: 'Quarterly Clean',
            price: '$29',
            period: '/visit',
            description: 'Perfect for small households needing basic maintenance.',
            icon: Shield,
            iconColor: PALETTE.primary,
            features: [
                'Manual scheduling',
                'Basic water quality report',
                'Standard support',
            ],
        },
        {
            id: 'bimonthly',
            name: 'Bi-Monthly Smart',
            price: '$49',
            period: '/visit',
            description: 'AI-powered monitoring for peace of mind.',
            icon: Zap,
            iconColor: PALETTE.warning,
            features: [
                'AI Leak detection',
                'Automated scheduling',
                'Priority 24/7 support',
                'Smart usage insights',
            ],
            badge: 'BEST VALUE',
            recommended: true,
        },
        {
            id: 'annual',
            name: 'Annual Premium',
            price: '$199',
            period: '/year',
            description: 'Comprehensive care for the entire year.',
            icon: Crown,
            iconColor: PALETTE.secondary,
            features: [
                'All Smart features included',
                'Monthly physical checkups',
                'Free filter replacement',
            ],
        },
    ];

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <ArrowLeft size={22} color={colors.text} />
                </TouchableOpacity>
                <Text style={[styles.headerTitle, { color: colors.text }]}>Subscription Plans</Text>
                <View style={{ width: 24 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                {/* Hero */}
                <View style={styles.hero}>
                    <Text style={[styles.heroTitle, { color: colors.text }]}>Choose Your Shield</Text>
                    <Text style={[styles.heroSubtitle, { color: colors.textSecondary }]}>
                        Flexible plans for proactive water health.
                    </Text>
                </View>

                {/* Plan Cards */}
                {plans.map((plan) => {
                    const isSelected = selectedPlan === plan.id;
                    const isRecommended = plan.recommended;

                    return (
                        <TouchableOpacity
                            key={plan.id}
                            style={[
                                styles.planCard,
                                {
                                    backgroundColor: colors.surface,
                                    borderColor: isSelected ? PALETTE.primary : colors.border,
                                    borderWidth: isSelected ? 1.5 : 1,
                                },
                            ]}
                            onPress={() => setSelectedPlan(plan.id)}
                            activeOpacity={0.8}
                        >
                            {/* Badge */}
                            {plan.badge && (
                                <View style={[styles.badge, { backgroundColor: PALETTE.primary }]}>
                                    <Text style={styles.badgeText}>{plan.badge}</Text>
                                </View>
                            )}

                            {/* Plan Header */}
                            <View style={styles.planHeader}>
                                <View style={[styles.planIcon, { backgroundColor: `${plan.iconColor}15` }]}>
                                    <plan.icon size={20} color={plan.iconColor} />
                                </View>
                                <Text style={[styles.planName, { color: colors.text }]}>{plan.name}</Text>
                            </View>

                            {/* Price */}
                            <View style={styles.priceRow}>
                                <Text style={[styles.priceValue, { color: PALETTE.primary }]}>{plan.price}</Text>
                                <Text style={[styles.pricePeriod, { color: colors.textTertiary }]}>{plan.period}</Text>
                            </View>

                            {/* Description */}
                            <Text style={[styles.planDesc, { color: colors.textSecondary }]}>{plan.description}</Text>

                            {/* Features */}
                            <View style={styles.featureList}>
                                {plan.features.map((feat, idx) => (
                                    <View key={idx} style={styles.featureRow}>
                                        <View style={[styles.checkCircle, { backgroundColor: `${PALETTE.primary}15` }]}>
                                            <Check size={12} color={PALETTE.primary} />
                                        </View>
                                        <Text style={[styles.featureText, { color: colors.text }]}>{feat}</Text>
                                    </View>
                                ))}
                            </View>

                            {/* CTA Button */}
                            {isRecommended ? (
                                <TouchableOpacity style={[styles.ctaButton, { backgroundColor: PALETTE.primary }, SHADOWS.button]}>
                                    <Text style={styles.ctaText}>Subscribe Now</Text>
                                    <ArrowRight size={18} color="#000" />
                                </TouchableOpacity>
                            ) : (
                                <TouchableOpacity style={[styles.outlineButton, { borderColor: colors.textTertiary }]}>
                                    <Text style={[styles.outlineText, { color: colors.text }]}>Select Plan</Text>
                                </TouchableOpacity>
                            )}
                        </TouchableOpacity>
                    );
                })}

                {/* Compare Link */}
                <TouchableOpacity style={styles.compareLink}>
                    <ChevronDown size={16} color={PALETTE.primary} />
                    <Text style={[styles.compareLinkText, { color: PALETTE.primary }]}>Compare all features</Text>
                </TouchableOpacity>

                {/* Footer */}
                <Text style={[styles.footerNote, { color: colors.textTertiary }]}>
                    No hidden fees, cancel anytime.
                </Text>

                <View style={{ height: SPACING.xxl }} />
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, paddingTop: SPACING.xxl },
    header: {
        flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
        paddingHorizontal: SPACING.l, marginBottom: SPACING.m,
    },
    backButton: { padding: SPACING.s, marginLeft: -SPACING.s },
    headerTitle: { fontSize: FONT_SIZE.l, fontWeight: '700' },
    scrollContent: { paddingHorizontal: SPACING.l, paddingBottom: SPACING.xl },

    // Hero
    hero: { alignItems: 'center', marginBottom: SPACING.xl },
    heroTitle: { fontSize: FONT_SIZE.xxl, fontWeight: '800', marginBottom: 6 },
    heroSubtitle: { fontSize: FONT_SIZE.s },

    // Plan Card
    planCard: {
        borderRadius: BORDER_RADIUS.xxl, padding: SPACING.l,
        marginBottom: SPACING.l, position: 'relative', overflow: 'visible',
    },
    badge: {
        position: 'absolute', top: -12, right: SPACING.m,
        paddingHorizontal: 14, paddingVertical: 5, borderRadius: 14,
    },
    badgeText: { color: '#000', fontSize: 10, fontWeight: '900', letterSpacing: 0.5 },
    planHeader: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: SPACING.s },
    planIcon: { width: 38, height: 38, borderRadius: 10, justifyContent: 'center', alignItems: 'center' },
    planName: { fontSize: FONT_SIZE.l, fontWeight: '700' },
    priceRow: { flexDirection: 'row', alignItems: 'baseline', marginBottom: 6 },
    priceValue: { fontSize: 36, fontWeight: '800' },
    pricePeriod: { fontSize: FONT_SIZE.s, marginLeft: 4 },
    planDesc: { fontSize: FONT_SIZE.s, lineHeight: 20, marginBottom: SPACING.m },

    // Features
    featureList: { marginBottom: SPACING.m },
    featureRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10, gap: 10 },
    checkCircle: { width: 24, height: 24, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
    featureText: { fontSize: FONT_SIZE.s },

    // Buttons
    ctaButton: {
        flexDirection: 'row', justifyContent: 'center', alignItems: 'center',
        paddingVertical: 16, borderRadius: BORDER_RADIUS.xl, gap: 8,
    },
    ctaText: { color: '#000', fontSize: FONT_SIZE.m, fontWeight: '800' },
    outlineButton: {
        justifyContent: 'center', alignItems: 'center',
        paddingVertical: 14, borderRadius: BORDER_RADIUS.xl, borderWidth: 1,
    },
    outlineText: { fontSize: FONT_SIZE.m, fontWeight: '600' },

    // Compare
    compareLink: {
        flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
        gap: 6, marginTop: SPACING.s, marginBottom: SPACING.m,
    },
    compareLinkText: { fontSize: FONT_SIZE.s, fontWeight: '700' },
    footerNote: { fontSize: FONT_SIZE.xs, textAlign: 'center' },
});

export default SubscriptionScreen;
