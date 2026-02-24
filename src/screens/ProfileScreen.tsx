import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAuthStore } from '../store/authStore';
import { useTheme, SPACING, FONT_SIZE, BORDER_RADIUS, PALETTE, SHADOWS } from '../constants/theme';
import { ArrowLeft, User, Phone, Mail, Edit3, Camera, RefreshCw, Trash2, Check, Shield } from 'lucide-react-native';

const ProfileScreen = () => {
    const { colors } = useTheme();
    const navigation = useNavigation<any>();
    const { user } = useAuthStore();

    const [name, setName] = useState(user?.firstName ? `${user.firstName} ${user.lastName}` : 'Alex Mercer');
    const [phone, setPhone] = useState('+1 555 0192');
    const [email, setEmail] = useState(user?.email || 'alex@tankpulse.io');

    const fields = [
        { icon: User, label: 'FULL NAME', value: name, onChangeText: setName, keyboard: 'default' as const },
        { icon: Phone, label: 'PHONE NUMBER', value: phone, onChangeText: setPhone, keyboard: 'phone-pad' as const },
        { icon: Mail, label: 'EMAIL ADDRESS', value: email, onChangeText: setEmail, keyboard: 'email-address' as const },
    ];

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <ArrowLeft size={22} color={colors.text} />
                </TouchableOpacity>
                <Text style={[styles.headerTitle, { color: colors.text }]}>Profile</Text>
                <View style={{ width: 24 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                {/* Avatar Section */}
                <View style={styles.avatarSection}>
                    <View style={styles.avatarWrapper}>
                        <View style={[styles.avatarRing, { borderColor: PALETTE.primary }]}>
                            <Image
                                source={{ uri: 'https://i.pravatar.cc/300?img=11' }}
                                style={styles.avatarImage}
                            />
                        </View>
                        <TouchableOpacity style={[styles.editBadge, { backgroundColor: PALETTE.primary }]}>
                            <Camera size={14} color="#000" />
                        </TouchableOpacity>
                    </View>
                    <Text style={[styles.profileName, { color: colors.text }]}>{name}</Text>
                    <View style={[styles.rolePill, { backgroundColor: `${PALETTE.primary}15` }]}>
                        <Shield size={12} color={PALETTE.primary} />
                        <Text style={[styles.roleText, { color: PALETTE.primary }]}>IoT Home Manager</Text>
                    </View>
                </View>

                {/* Photo Actions */}
                <View style={styles.actionRow}>
                    {[
                        { icon: Camera, label: 'Add Photo' },
                        { icon: RefreshCw, label: 'Change' },
                        { icon: Trash2, label: 'Remove' },
                    ].map((action, idx) => (
                        <TouchableOpacity
                            key={idx}
                            style={[styles.actionBtn, { backgroundColor: colors.surface, borderColor: colors.border }]}
                        >
                            <action.icon size={18} color={PALETTE.primary} />
                            <Text style={[styles.actionText, { color: colors.textSecondary }]}>{action.label}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Account Details */}
                <View style={styles.sectionHeader}>
                    <Text style={[styles.sectionTitle, { color: colors.textTertiary }]}>ACCOUNT DETAILS</Text>
                </View>

                <View style={styles.detailsContainer}>
                    {fields.map((field, idx) => (
                        <View key={idx} style={[styles.inputCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                            <View style={[styles.iconBox, { backgroundColor: `${PALETTE.primary}12` }]}>
                                <field.icon size={18} color={PALETTE.primary} />
                            </View>
                            <View style={styles.inputContent}>
                                <Text style={[styles.inputLabel, { color: colors.textTertiary }]}>{field.label}</Text>
                                <TextInput
                                    style={[styles.inputText, { color: colors.text }]}
                                    value={field.value}
                                    onChangeText={field.onChangeText}
                                    keyboardType={field.keyboard}
                                    autoCapitalize={field.keyboard === 'email-address' ? 'none' : 'words'}
                                    placeholderTextColor={colors.textTertiary}
                                />
                            </View>
                            <Edit3 size={16} color={colors.textTertiary} />
                        </View>
                    ))}
                </View>
            </ScrollView>

            {/* Save Button */}
            <View style={[styles.footer, { backgroundColor: colors.background }]}>
                <TouchableOpacity style={[styles.saveButton, { backgroundColor: PALETTE.primary }, SHADOWS.button]}>
                    <Check size={20} color="#000" style={{ marginRight: 8 }} />
                    <Text style={styles.saveButtonText}>Save Changes</Text>
                </TouchableOpacity>
            </View>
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
    scrollContent: { paddingHorizontal: SPACING.l, paddingBottom: 110 },

    // Avatar
    avatarSection: { alignItems: 'center', marginBottom: SPACING.l },
    avatarWrapper: { position: 'relative', marginBottom: SPACING.m },
    avatarRing: { width: 110, height: 110, borderRadius: 55, borderWidth: 2.5, padding: 3 },
    avatarImage: { width: '100%', height: '100%', borderRadius: 55 },
    editBadge: {
        position: 'absolute', bottom: 2, right: 2,
        width: 32, height: 32, borderRadius: 16,
        justifyContent: 'center', alignItems: 'center',
        borderWidth: 3, borderColor: PALETTE.darkBackground,
    },
    profileName: { fontSize: FONT_SIZE.xxl, fontWeight: '800', marginBottom: 8 },
    rolePill: {
        flexDirection: 'row', alignItems: 'center', gap: 6,
        paddingHorizontal: 14, paddingVertical: 6, borderRadius: BORDER_RADIUS.round,
    },
    roleText: { fontSize: FONT_SIZE.xs, fontWeight: '700' },

    // Actions
    actionRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: SPACING.xl },
    actionBtn: {
        width: '30%', paddingVertical: 14, borderRadius: BORDER_RADIUS.l,
        alignItems: 'center', gap: 6, borderWidth: 1,
    },
    actionText: { fontSize: FONT_SIZE.xs, fontWeight: '600' },

    // Section
    sectionHeader: { marginBottom: SPACING.m },
    sectionTitle: { fontSize: FONT_SIZE.xs, fontWeight: '800', letterSpacing: 1.5 },

    // Fields
    detailsContainer: { gap: 12 },
    inputCard: {
        flexDirection: 'row', alignItems: 'center',
        padding: SPACING.m, borderRadius: BORDER_RADIUS.xl, borderWidth: 1,
    },
    iconBox: {
        width: 40, height: 40, borderRadius: 12,
        justifyContent: 'center', alignItems: 'center', marginRight: SPACING.m,
    },
    inputContent: { flex: 1 },
    inputLabel: { fontSize: 10, fontWeight: '700', marginBottom: 2, letterSpacing: 0.5 },
    inputText: { fontSize: FONT_SIZE.m, fontWeight: '600', padding: 0 },

    // Footer
    footer: { padding: SPACING.l, position: 'absolute', bottom: 0, left: 0, right: 0 },
    saveButton: {
        flexDirection: 'row', justifyContent: 'center', alignItems: 'center',
        paddingVertical: 16, borderRadius: BORDER_RADIUS.xl,
    },
    saveButtonText: { color: '#000', fontSize: FONT_SIZE.l, fontWeight: '800' },
});

export default ProfileScreen;
