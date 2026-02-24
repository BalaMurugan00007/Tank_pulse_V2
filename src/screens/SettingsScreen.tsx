import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Switch, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTheme, SPACING, FONT_SIZE, BORDER_RADIUS, PALETTE, SHADOWS } from '../constants/theme';
import { ArrowLeft, Bell, Droplet, Shield, Save, AlertTriangle } from 'lucide-react-native';

const SettingsScreen = () => {
    const { colors } = useTheme();
    const navigation = useNavigation<any>();

    const [overflowEnabled, setOverflowEnabled] = useState(true);
    const [overflowFreq, setOverflowFreq] = useState<'Instant' | 'Hourly' | 'Digest'>('Instant');
    const [contaminationAlert, setContaminationAlert] = useState(false);
    const [sensitivity, setSensitivity] = useState<'High' | 'Standard' | 'Critical'>('High');

    const handleSave = () => {
        Alert.alert("Success", "Settings preferences saved.");
        navigation.goBack();
    };

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <ArrowLeft size={22} color={colors.text} />
                </TouchableOpacity>
                <Text style={[styles.headerTitle, { color: colors.text }]}>Push Alert Settings</Text>
                <View style={{ width: 24 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

                {/* Overflow Protection */}
                <View style={styles.sectionHeader}>
                    <Droplet size={16} color={PALETTE.primary} />
                    <Text style={[styles.sectionTitle, { color: colors.textTertiary }]}>OVERFLOW PROTECTION</Text>
                </View>

                <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                    <View style={styles.rowBetween}>
                        <View style={{ flex: 1, paddingRight: SPACING.m }}>
                            <Text style={[styles.settingTitle, { color: colors.text }]}>Overflow Detection</Text>
                            <Text style={[styles.settingDesc, { color: colors.textSecondary }]}>
                                Get notified instantly when water levels exceed maximum capacity.
                            </Text>
                        </View>
                        <Switch
                            trackColor={{ false: colors.surfaceHighlight, true: PALETTE.primary }}
                            thumbColor={'#fff'}
                            onValueChange={setOverflowEnabled}
                            value={overflowEnabled}
                        />
                    </View>

                    {overflowEnabled && (
                        <View style={styles.subOptionContainer}>
                            <Text style={[styles.subLabel, { color: colors.textTertiary }]}>ALERT FREQUENCY</Text>
                            <View style={[styles.freqToggle, { backgroundColor: colors.background }]}>
                                {['Instant', 'Hourly', 'Digest'].map((opt) => {
                                    const active = overflowFreq === opt;
                                    return (
                                        <TouchableOpacity
                                            key={opt}
                                            style={[
                                                styles.freqBtn,
                                                active && { backgroundColor: PALETTE.primary }
                                            ]}
                                            onPress={() => setOverflowFreq(opt as any)}
                                        >
                                            <Text style={[
                                                styles.freqText,
                                                { color: active ? '#000' : colors.textSecondary },
                                                active && { fontWeight: '700' }
                                            ]}>
                                                {opt}
                                            </Text>
                                        </TouchableOpacity>
                                    );
                                })}
                            </View>
                        </View>
                    )}
                </View>

                {/* Water Quality */}
                <View style={styles.sectionHeader}>
                    <Shield size={16} color={PALETTE.primary} />
                    <Text style={[styles.sectionTitle, { color: colors.textTertiary }]}>WATER QUALITY</Text>
                </View>

                <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                    <View style={styles.rowBetween}>
                        <View style={{ flex: 1, paddingRight: SPACING.m }}>
                            <Text style={[styles.settingTitle, { color: colors.text }]}>Contamination Alert</Text>
                            <Text style={[styles.settingDesc, { color: colors.textSecondary }]}>
                                Receive warnings if pH levels or turbidity indicate unsafe water.
                            </Text>
                        </View>
                        <Switch
                            trackColor={{ false: colors.surfaceHighlight, true: PALETTE.primary }}
                            thumbColor={'#fff'}
                            onValueChange={setContaminationAlert}
                            value={contaminationAlert}
                        />
                    </View>

                    <View style={[styles.divider, { backgroundColor: colors.border }]} />

                    <Text style={[styles.subLabel, { color: colors.textTertiary, marginBottom: SPACING.s }]}>TRIGGER SENSITIVITY</Text>

                    {[
                        { id: 'High', label: 'High Sensitivity', desc: 'Alerts for minor deviations', color: PALETTE.warning },
                        { id: 'Standard', label: 'Standard', desc: 'Balanced for household use', color: PALETTE.primary },
                        { id: 'Critical', label: 'Critical Only', desc: 'Alerts only for severe hazards', color: PALETTE.error },
                    ].map((opt) => {
                        const isSelected = sensitivity === opt.id;
                        return (
                            <TouchableOpacity
                                key={opt.id}
                                style={[
                                    styles.radioRow,
                                    {
                                        backgroundColor: isSelected ? `${opt.color}10` : 'transparent',
                                        borderColor: isSelected ? opt.color : colors.border,
                                    }
                                ]}
                                onPress={() => setSensitivity(opt.id as any)}
                            >
                                <View style={{ flex: 1 }}>
                                    <Text style={[styles.radioLabel, { color: isSelected ? opt.color : colors.text }]}>{opt.label}</Text>
                                    <Text style={[styles.radioDesc, { color: colors.textSecondary }]}>{opt.desc}</Text>
                                </View>
                                <View style={[styles.radioCircle, { borderColor: isSelected ? opt.color : colors.textTertiary }]}>
                                    {isSelected && <View style={[styles.radioDot, { backgroundColor: opt.color }]} />}
                                </View>
                            </TouchableOpacity>
                        );
                    })}
                </View>

                {/* Notification Preview */}
                <View style={styles.sectionHeader}>
                    <Bell size={16} color={PALETTE.primary} />
                    <Text style={[styles.sectionTitle, { color: colors.textTertiary }]}>NOTIFICATION PREVIEW</Text>
                </View>

                <View style={[styles.previewCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                    <View style={[styles.previewIcon, { backgroundColor: `${PALETTE.warning}15` }]}>
                        <AlertTriangle size={20} color={PALETTE.warning} />
                    </View>
                    <View style={styles.previewContent}>
                        <Text style={[styles.previewMeta, { color: colors.textTertiary }]}>TANKPULSE • NOW</Text>
                        <Text style={[styles.previewTitle, { color: colors.text }]}>⚠️ Overflow Detected</Text>
                        <Text style={[styles.previewBody, { color: colors.textSecondary }]}>
                            Water level in Main Tank reached 100%. Auto-shutoff engaged.
                        </Text>
                    </View>
                </View>

            </ScrollView>

            {/* Save Button */}
            <View style={[styles.footer, { backgroundColor: colors.background }]}>
                <TouchableOpacity
                    style={[styles.saveButton, { backgroundColor: PALETTE.primary }, SHADOWS.button]}
                    onPress={handleSave}
                >
                    <Save size={20} color="#000" style={{ marginRight: 8 }} />
                    <Text style={styles.saveText}>Save Preferences</Text>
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

    // Section
    sectionHeader: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: SPACING.s, marginTop: SPACING.m },
    sectionTitle: { fontSize: FONT_SIZE.xs, fontWeight: '800', letterSpacing: 1.5 },

    // Card
    card: { borderRadius: BORDER_RADIUS.xl, padding: SPACING.l, marginBottom: SPACING.m, borderWidth: 1 },
    rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    settingTitle: { fontSize: FONT_SIZE.m, fontWeight: '700', marginBottom: 4 },
    settingDesc: { fontSize: FONT_SIZE.s, lineHeight: 20 },
    divider: { height: 1, marginVertical: SPACING.m },
    subOptionContainer: { marginTop: SPACING.m, paddingTop: SPACING.m, borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.05)' },
    subLabel: { fontSize: 10, fontWeight: '800', marginBottom: SPACING.s, letterSpacing: 0.5 },

    // Freq Toggle
    freqToggle: { flexDirection: 'row', padding: 4, borderRadius: BORDER_RADIUS.l },
    freqBtn: { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: BORDER_RADIUS.m },
    freqText: { fontSize: FONT_SIZE.s },

    // Radio
    radioRow: {
        flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
        padding: SPACING.m, borderRadius: BORDER_RADIUS.l, marginBottom: SPACING.s, borderWidth: 1,
    },
    radioLabel: { fontSize: FONT_SIZE.m, fontWeight: '600', marginBottom: 2 },
    radioDesc: { fontSize: FONT_SIZE.s },
    radioCircle: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, justifyContent: 'center', alignItems: 'center' },
    radioDot: { width: 12, height: 12, borderRadius: 6 },

    // Preview
    previewCard: {
        flexDirection: 'row', padding: SPACING.m,
        borderRadius: BORDER_RADIUS.xl, marginBottom: SPACING.xl, borderWidth: 1,
    },
    previewIcon: { width: 42, height: 42, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginRight: SPACING.m },
    previewContent: { flex: 1 },
    previewMeta: { fontSize: 10, fontWeight: '800', marginBottom: 2, letterSpacing: 0.5 },
    previewTitle: { fontSize: FONT_SIZE.m, fontWeight: '700', marginBottom: 2 },
    previewBody: { fontSize: FONT_SIZE.s, lineHeight: 20 },

    // Footer
    footer: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: SPACING.l },
    saveButton: {
        flexDirection: 'row', justifyContent: 'center', alignItems: 'center',
        paddingVertical: 16, borderRadius: BORDER_RADIUS.xl,
    },
    saveText: { color: '#000', fontSize: FONT_SIZE.l, fontWeight: '800' },
});

export default SettingsScreen;
