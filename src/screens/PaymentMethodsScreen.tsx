import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTheme, SPACING, FONT_SIZE, BORDER_RADIUS, PALETTE, SHADOWS } from '../constants/theme';
import {
    ArrowLeft, CreditCard, Plus, Trash2, Check, Banknote, Smartphone, ChevronRight
} from 'lucide-react-native';

interface PaymentCard {
    id: string;
    brand: string;
    last4: string;
    expiry: string;
    color: string;
    gradientEnd: string;
}

const PaymentMethodsScreen = () => {
    const { colors } = useTheme();
    const navigation = useNavigation<any>();
    const [defaultCard, setDefaultCard] = useState('1');

    const [cards, setCards] = useState<PaymentCard[]>([
        { id: '1', brand: 'VISA', last4: '4242', expiry: '08/27', color: '#1A1F71', gradientEnd: '#2B3BA0' },
        { id: '2', brand: 'MASTERCARD', last4: '8888', expiry: '12/26', color: '#EB001B', gradientEnd: '#F79E1B' },
    ]);

    const handleDelete = (id: string) => {
        Alert.alert('Remove Card', 'Remove this payment method?', [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Remove', style: 'destructive', onPress: () => setCards(cards.filter(c => c.id !== id)) },
        ]);
    };

    const otherMethods = [
        { icon: Banknote, label: 'Cash on Service', desc: 'Pay when technician arrives', color: PALETTE.success },
        { icon: Smartphone, label: 'UPI / Bank Transfer', desc: 'Google Pay, PhonePe, etc.', color: PALETTE.secondary },
    ];

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <ArrowLeft size={22} color={colors.text} />
                </TouchableOpacity>
                <Text style={[styles.headerTitle, { color: colors.text }]}>Payment Methods</Text>
                <View style={{ width: 24 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                {/* Cards */}
                <View style={styles.sectionHeader}>
                    <CreditCard size={16} color={PALETTE.primary} />
                    <Text style={[styles.sectionTitle, { color: colors.textTertiary }]}>SAVED CARDS</Text>
                </View>

                {cards.map((card) => {
                    const isDefault = defaultCard === card.id;

                    return (
                        <TouchableOpacity
                            key={card.id}
                            style={[styles.cardItem, {
                                backgroundColor: colors.surface,
                                borderColor: isDefault ? PALETTE.primary : colors.border,
                                borderWidth: isDefault ? 1.5 : 1,
                            }]}
                            onPress={() => setDefaultCard(card.id)}
                            activeOpacity={0.7}
                        >
                            <View style={styles.cardTop}>
                                {/* Brand chip */}
                                <View style={[styles.brandChip, { backgroundColor: card.color }]}>
                                    <Text style={styles.brandText}>{card.brand}</Text>
                                </View>

                                {isDefault && (
                                    <View style={[styles.defaultBadge, { backgroundColor: `${PALETTE.primary}20` }]}>
                                        <Check size={12} color={PALETTE.primary} />
                                        <Text style={[styles.defaultText, { color: PALETTE.primary }]}>Default</Text>
                                    </View>
                                )}
                            </View>

                            <View style={styles.cardMiddle}>
                                <Text style={[styles.cardDots, { color: colors.textTertiary }]}>•••• •••• ••••</Text>
                                <Text style={[styles.cardLast4, { color: colors.text }]}> {card.last4}</Text>
                            </View>

                            <View style={styles.cardBottom}>
                                <Text style={[styles.cardExpiry, { color: colors.textTertiary }]}>Expires {card.expiry}</Text>
                                <TouchableOpacity
                                    style={[styles.deleteBtn, { backgroundColor: 'rgba(255, 59, 48, 0.1)' }]}
                                    onPress={() => handleDelete(card.id)}
                                >
                                    <Trash2 size={14} color={PALETTE.error} />
                                </TouchableOpacity>
                            </View>
                        </TouchableOpacity>
                    );
                })}

                {/* Add Card */}
                <TouchableOpacity style={[styles.addCard, { borderColor: colors.border }]}>
                    <View style={[styles.addIcon, { backgroundColor: `${PALETTE.primary}15` }]}>
                        <Plus size={22} color={PALETTE.primary} />
                    </View>
                    <Text style={[styles.addText, { color: PALETTE.primary }]}>Add New Card</Text>
                </TouchableOpacity>

                {/* Other Methods */}
                <View style={[styles.sectionHeader, { marginTop: SPACING.l }]}>
                    <Banknote size={16} color={PALETTE.primary} />
                    <Text style={[styles.sectionTitle, { color: colors.textTertiary }]}>OTHER METHODS</Text>
                </View>

                {otherMethods.map((method, idx) => (
                    <TouchableOpacity
                        key={idx}
                        style={[styles.otherMethod, { backgroundColor: colors.surface, borderColor: colors.border }]}
                        activeOpacity={0.7}
                    >
                        <View style={[styles.methodIcon, { backgroundColor: `${method.color}15` }]}>
                            <method.icon size={20} color={method.color} />
                        </View>
                        <View style={styles.methodInfo}>
                            <Text style={[styles.methodLabel, { color: colors.text }]}>{method.label}</Text>
                            <Text style={[styles.methodDesc, { color: colors.textTertiary }]}>{method.desc}</Text>
                        </View>
                        <ChevronRight size={18} color={colors.textTertiary} />
                    </TouchableOpacity>
                ))}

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

    // Section
    sectionHeader: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: SPACING.m },
    sectionTitle: { fontSize: FONT_SIZE.xs, fontWeight: '800', letterSpacing: 1.5 },

    // Card Item
    cardItem: {
        padding: SPACING.l, borderRadius: BORDER_RADIUS.xl,
        marginBottom: SPACING.m,
    },
    cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: SPACING.l },
    brandChip: {
        paddingHorizontal: 12, paddingVertical: 4, borderRadius: 6,
    },
    brandText: { color: '#fff', fontSize: 11, fontWeight: '900', letterSpacing: 1 },
    defaultBadge: {
        flexDirection: 'row', alignItems: 'center', gap: 4,
        paddingHorizontal: 10, paddingVertical: 4, borderRadius: BORDER_RADIUS.round,
    },
    defaultText: { fontSize: 11, fontWeight: '700' },
    cardMiddle: { flexDirection: 'row', alignItems: 'center', marginBottom: SPACING.m },
    cardDots: { fontSize: FONT_SIZE.xl, fontWeight: '400', letterSpacing: 2 },
    cardLast4: { fontSize: FONT_SIZE.xl, fontWeight: '800', letterSpacing: 2 },
    cardBottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    cardExpiry: { fontSize: FONT_SIZE.s },
    deleteBtn: { width: 36, height: 36, borderRadius: 10, justifyContent: 'center', alignItems: 'center' },

    // Add Card
    addCard: {
        borderWidth: 1.5, borderStyle: 'dashed', borderRadius: BORDER_RADIUS.xl,
        paddingVertical: SPACING.l, alignItems: 'center', marginBottom: SPACING.m, gap: 8,
    },
    addIcon: { width: 48, height: 48, borderRadius: 14, justifyContent: 'center', alignItems: 'center' },
    addText: { fontSize: FONT_SIZE.m, fontWeight: '700' },

    // Other Methods
    otherMethod: {
        flexDirection: 'row', alignItems: 'center',
        padding: SPACING.m, borderRadius: BORDER_RADIUS.xl, borderWidth: 1, marginBottom: 10,
    },
    methodIcon: { width: 44, height: 44, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginRight: SPACING.m },
    methodInfo: { flex: 1 },
    methodLabel: { fontSize: FONT_SIZE.m, fontWeight: '600' },
    methodDesc: { fontSize: FONT_SIZE.xs, marginTop: 2 },
});

export default PaymentMethodsScreen;
