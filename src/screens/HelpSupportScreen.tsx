import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput, Linking } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTheme, SPACING, FONT_SIZE, BORDER_RADIUS, PALETTE, SHADOWS } from '../constants/theme';
import {
    ArrowLeft, Phone, Mail, MessageCircle, ChevronDown, ChevronUp,
    Send, FileText, Shield, ExternalLink, Headphones
} from 'lucide-react-native';

const HelpSupportScreen = () => {
    const { colors } = useTheme();
    const navigation = useNavigation<any>();
    const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
    const [message, setMessage] = useState('');

    const contactOptions = [
        {
            icon: Phone, label: 'Call Us', detail: '24/7 Helpline',
            color: PALETTE.success, action: () => Linking.openURL('tel:+15550100'),
        },
        {
            icon: Mail, label: 'Email', detail: '24h Reply',
            color: PALETTE.primary, action: () => Linking.openURL('mailto:support@tankpulse.io'),
        },
        {
            icon: MessageCircle, label: 'Live Chat', detail: 'Online Now',
            color: PALETTE.secondary, action: () => { },
        },
    ];

    const faqs = [
        { q: 'How does the IoT sensor work?', a: 'Our smart sensor uses ultrasonic waves to accurately measure your water level in real-time. Data is transmitted over Wi-Fi to our servers every 15 seconds.' },
        { q: 'Can I control the motor remotely?', a: 'Yes! With TankPulse IoT, you can turn your motor ON/OFF from anywhere. The app also supports auto-fill schedules based on your water usage patterns.' },
        { q: 'What if the sensor goes offline?', a: 'You\'ll receive a push notification immediately. The app switches to estimated data mode and reconnects automatically when Wi-Fi is restored.' },
        { q: 'How do I schedule a service?', a: 'Go to Home → Book Tank Service. Select your service type, pick a time slot, and confirm. You\'ll receive SMS and in-app confirmation.' },
        { q: 'Is my data secure?', a: 'Absolutely. All data is encrypted with AES-256 and transmitted over TLS 1.3. We follow SOC 2 compliance standards for data privacy.' },
    ];

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <ArrowLeft size={22} color={colors.text} />
                </TouchableOpacity>
                <Text style={[styles.headerTitle, { color: colors.text }]}>Help & Support</Text>
                <View style={{ width: 24 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                {/* Hero */}
                <View style={styles.hero}>
                    <View style={[styles.heroIcon, { backgroundColor: `${PALETTE.primary}15` }]}>
                        <Headphones size={28} color={PALETTE.primary} />
                    </View>
                    <Text style={[styles.heroTitle, { color: colors.text }]}>How can we help?</Text>
                    <Text style={[styles.heroSub, { color: colors.textSecondary }]}>
                        Get in touch or browse FAQs below
                    </Text>
                </View>

                {/* Contact Options */}
                <View style={styles.contactRow}>
                    {contactOptions.map((opt, idx) => (
                        <TouchableOpacity
                            key={idx}
                            style={[styles.contactCard, { backgroundColor: colors.surface, borderColor: colors.border }]}
                            onPress={opt.action}
                            activeOpacity={0.7}
                        >
                            <View style={[styles.contactIcon, { backgroundColor: `${opt.color}15` }]}>
                                <opt.icon size={20} color={opt.color} />
                            </View>
                            <Text style={[styles.contactLabel, { color: colors.text }]}>{opt.label}</Text>
                            <Text style={[styles.contactDetail, { color: colors.textTertiary }]}>{opt.detail}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* FAQ */}
                <View style={styles.sectionHeader}>
                    <Text style={[styles.sectionTitle, { color: colors.textTertiary }]}>FREQUENTLY ASKED</Text>
                </View>

                <View style={styles.faqContainer}>
                    {faqs.map((faq, idx) => {
                        const isOpen = expandedFaq === idx;
                        return (
                            <TouchableOpacity
                                key={idx}
                                style={[styles.faqCard, {
                                    backgroundColor: colors.surface,
                                    borderColor: isOpen ? PALETTE.primary : colors.border,
                                }]}
                                onPress={() => setExpandedFaq(isOpen ? null : idx)}
                                activeOpacity={0.8}
                            >
                                <View style={styles.faqHeader}>
                                    <Text style={[styles.faqQuestion, { color: isOpen ? PALETTE.primary : colors.text }]}>{faq.q}</Text>
                                    {isOpen
                                        ? <ChevronUp size={18} color={PALETTE.primary} />
                                        : <ChevronDown size={18} color={colors.textTertiary} />
                                    }
                                </View>
                                {isOpen && (
                                    <Text style={[styles.faqAnswer, { color: colors.textSecondary }]}>{faq.a}</Text>
                                )}
                            </TouchableOpacity>
                        );
                    })}
                </View>

                {/* Send Message */}
                <View style={styles.sectionHeader}>
                    <Text style={[styles.sectionTitle, { color: colors.textTertiary }]}>SEND A MESSAGE</Text>
                </View>

                <View style={[styles.messageCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                    <TextInput
                        style={[styles.messageInput, { color: colors.text }]}
                        placeholder="Describe your issue..."
                        placeholderTextColor={colors.textTertiary}
                        multiline
                        value={message}
                        onChangeText={setMessage}
                        textAlignVertical="top"
                    />
                    <TouchableOpacity style={[styles.sendBtn, { backgroundColor: PALETTE.primary }]}>
                        <Send size={18} color="#000" />
                        <Text style={styles.sendText}>Send</Text>
                    </TouchableOpacity>
                </View>

                {/* Resources */}
                <View style={styles.sectionHeader}>
                    <Text style={[styles.sectionTitle, { color: colors.textTertiary }]}>RESOURCES</Text>
                </View>

                {[
                    { icon: FileText, label: 'Terms of Service' },
                    { icon: Shield, label: 'Privacy Policy' },
                ].map((item, idx) => (
                    <TouchableOpacity
                        key={idx}
                        style={[styles.resourceRow, { backgroundColor: colors.surface, borderColor: colors.border }]}
                    >
                        <View style={styles.resourceLeft}>
                            <item.icon size={18} color={colors.textSecondary} />
                            <Text style={[styles.resourceText, { color: colors.text }]}>{item.label}</Text>
                        </View>
                        <ExternalLink size={16} color={colors.textTertiary} />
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

    // Hero
    hero: { alignItems: 'center', marginBottom: SPACING.xl },
    heroIcon: {
        width: 56, height: 56, borderRadius: 18,
        justifyContent: 'center', alignItems: 'center', marginBottom: SPACING.m,
    },
    heroTitle: { fontSize: FONT_SIZE.xxl, fontWeight: '800', marginBottom: 4 },
    heroSub: { fontSize: FONT_SIZE.s },

    // Contact
    contactRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: SPACING.xl },
    contactCard: {
        width: '31%', paddingVertical: SPACING.m, paddingHorizontal: 8,
        borderRadius: BORDER_RADIUS.l, alignItems: 'center', borderWidth: 1, gap: 6,
    },
    contactIcon: { width: 44, height: 44, borderRadius: 14, justifyContent: 'center', alignItems: 'center' },
    contactLabel: { fontSize: FONT_SIZE.s, fontWeight: '700' },
    contactDetail: { fontSize: FONT_SIZE.xs },

    // Section
    sectionHeader: { marginBottom: SPACING.m },
    sectionTitle: { fontSize: FONT_SIZE.xs, fontWeight: '800', letterSpacing: 1.5 },

    // FAQ
    faqContainer: { gap: 10, marginBottom: SPACING.xl },
    faqCard: { padding: SPACING.m, borderRadius: BORDER_RADIUS.l, borderWidth: 1 },
    faqHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    faqQuestion: { flex: 1, fontSize: FONT_SIZE.m, fontWeight: '600', marginRight: 8 },
    faqAnswer: { fontSize: FONT_SIZE.s, lineHeight: 22, marginTop: 10 },

    // Message
    messageCard: { borderRadius: BORDER_RADIUS.xl, borderWidth: 1, padding: SPACING.m, marginBottom: SPACING.xl },
    messageInput: { height: 100, fontSize: FONT_SIZE.m, marginBottom: SPACING.m },
    sendBtn: {
        flexDirection: 'row', justifyContent: 'center', alignItems: 'center',
        paddingVertical: 14, borderRadius: BORDER_RADIUS.l, gap: 8,
    },
    sendText: { color: '#000', fontSize: FONT_SIZE.m, fontWeight: '800' },

    // Resources
    resourceRow: {
        flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
        padding: SPACING.m, borderRadius: BORDER_RADIUS.l, borderWidth: 1, marginBottom: 10,
    },
    resourceLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    resourceText: { fontSize: FONT_SIZE.m, fontWeight: '600' },
});

export default HelpSupportScreen;
