import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, RefreshControl } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTheme, SPACING, FONT_SIZE, BORDER_RADIUS, PALETTE, SHADOWS } from '../../constants/theme';
import { ArrowLeft, Clock, CheckCircle, XCircle, Calendar, RefreshCw, MapPin, User } from 'lucide-react-native';

type TabType = 'Upcoming' | 'Completed' | 'Missed';

const ServiceHistoryScreen = () => {
    const { colors } = useTheme();
    const navigation = useNavigation<any>();
    const [refreshing, setRefreshing] = useState(false);
    const [activeTab, setActiveTab] = useState<TabType>('Upcoming');

    const allServices = [
        {
            id: '1', service: 'Deep Cleaning', date: 'Feb 18, 2026', time: '10:00 AM',
            status: 'Upcoming' as TabType, price: '$45.00', technician: 'John Doe', location: 'Main Tank – Rooftop',
        },
        {
            id: '2', service: 'Health Inspection', date: 'Feb 25, 2026', time: '02:00 PM',
            status: 'Upcoming' as TabType, price: '$30.00', technician: 'Pending', location: 'Underground Tank',
        },
        {
            id: '3', service: 'Deep Cleaning', date: 'Jan 14, 2026', time: '10:00 AM',
            status: 'Completed' as TabType, price: '$45.00', technician: 'John Doe', location: 'Main Tank – Rooftop',
        },
        {
            id: '4', service: 'IoT Sensor Install', date: 'Dec 02, 2025', time: '03:30 PM',
            status: 'Completed' as TabType, price: '$120.00', technician: 'Mike Ross', location: 'Main Tank – Rooftop',
        },
        {
            id: '5', service: 'Water Quality Test', date: 'Nov 10, 2025', time: '11:00 AM',
            status: 'Completed' as TabType, price: '$25.00', technician: 'Sarah Lee', location: 'Underground Tank',
        },
        {
            id: '6', service: 'Health Inspection', date: 'Jan 05, 2026', time: '09:00 AM',
            status: 'Missed' as TabType, price: '$0.00', technician: '-', location: 'Main Tank – Rooftop',
        },
        {
            id: '7', service: 'Filter Replacement', date: 'Oct 20, 2025', time: '04:00 PM',
            status: 'Missed' as TabType, price: '$0.00', technician: '-', location: 'Underground Tank',
        },
    ];

    const filteredServices = allServices.filter(s => s.status === activeTab);

    const onRefresh = () => {
        setRefreshing(true);
        setTimeout(() => setRefreshing(false), 1500);
    };

    const getStatusColor = (status: TabType) => {
        switch (status) {
            case 'Completed': return PALETTE.success;
            case 'Missed': return PALETTE.error;
            case 'Upcoming': return PALETTE.warning;
            default: return colors.textSecondary;
        }
    };

    const getStatusIcon = (status: TabType) => {
        switch (status) {
            case 'Completed': return <CheckCircle size={14} color={PALETTE.success} />;
            case 'Missed': return <XCircle size={14} color={PALETTE.error} />;
            case 'Upcoming': return <Clock size={14} color={PALETTE.warning} />;
            default: return null;
        }
    };

    const getTabCount = (tab: TabType) => allServices.filter(s => s.status === tab).length;
    const tabs: TabType[] = ['Upcoming', 'Completed', 'Missed'];

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <ArrowLeft size={22} color={colors.text} />
                </TouchableOpacity>
                <Text style={[styles.headerTitle, { color: colors.text }]}>Service History</Text>
                <View style={{ width: 24 }} />
            </View>

            {/* Tabs */}
            <View style={[styles.tabContainer, { backgroundColor: colors.surface }]}>
                {tabs.map((tab) => {
                    const isActive = activeTab === tab;
                    return (
                        <TouchableOpacity
                            key={tab}
                            style={[styles.tab, isActive && { backgroundColor: PALETTE.primary }]}
                            onPress={() => setActiveTab(tab)}
                        >
                            <Text style={[
                                styles.tabText,
                                { color: isActive ? '#000' : colors.textSecondary },
                                isActive && { fontWeight: '700' }
                            ]}>
                                {tab}
                            </Text>
                            <View style={[
                                styles.tabBadge,
                                { backgroundColor: isActive ? 'rgba(0,0,0,0.2)' : colors.surfaceHighlight }
                            ]}>
                                <Text style={[
                                    styles.tabBadgeText,
                                    { color: isActive ? '#000' : colors.textTertiary }
                                ]}>
                                    {getTabCount(tab)}
                                </Text>
                            </View>
                        </TouchableOpacity>
                    );
                })}
            </View>

            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
                refreshControl={
                    <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={PALETTE.primary} />
                }
            >
                {filteredServices.length === 0 ? (
                    <View style={styles.emptyState}>
                        <Text style={styles.emptyEmoji}>📋</Text>
                        <Text style={[styles.emptyTitle, { color: colors.text }]}>No {activeTab} Services</Text>
                        <Text style={[styles.emptyDesc, { color: colors.textSecondary }]}>
                            {activeTab === 'Upcoming'
                                ? 'You have no upcoming bookings. Book a service now!'
                                : activeTab === 'Missed'
                                    ? 'Great! You haven\'t missed any services.'
                                    : 'Your completed services will appear here.'}
                        </Text>
                    </View>
                ) : (
                    filteredServices.map((item) => (
                        <View key={item.id} style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                            {/* Card Header */}
                            <View style={styles.cardHeader}>
                                <Text style={[styles.serviceName, { color: colors.text }]}>{item.service}</Text>
                                <View style={[styles.statusPill, { backgroundColor: `${getStatusColor(item.status)}15` }]}>
                                    {getStatusIcon(item.status)}
                                    <Text style={[styles.statusText, { color: getStatusColor(item.status) }]}>{item.status}</Text>
                                </View>
                            </View>

                            {/* Details */}
                            {[
                                { icon: Calendar, text: `${item.date} • ${item.time}` },
                                { icon: MapPin, text: item.location },
                                { icon: User, text: item.technician },
                            ].map((detail, idx) => (
                                <View key={idx} style={styles.detailRow}>
                                    <detail.icon size={14} color={colors.textTertiary} />
                                    <Text style={[styles.detailText, { color: colors.textSecondary }]}>{detail.text}</Text>
                                </View>
                            ))}

                            <View style={[styles.divider, { backgroundColor: colors.border }]} />

                            {/* Card Footer */}
                            <View style={styles.cardFooter}>
                                <Text style={[styles.price, { color: colors.text }]}>{item.price}</Text>

                                {item.status === 'Completed' && (
                                    <TouchableOpacity style={[styles.actionBtn, { backgroundColor: `${PALETTE.primary}15` }]}>
                                        <RefreshCw size={14} color={PALETTE.primary} />
                                        <Text style={[styles.actionText, { color: PALETTE.primary }]}>Rebook</Text>
                                    </TouchableOpacity>
                                )}
                                {item.status === 'Upcoming' && (
                                    <TouchableOpacity style={[styles.actionBtn, { backgroundColor: 'rgba(239, 68, 68, 0.1)' }]}>
                                        <XCircle size={14} color={PALETTE.error} />
                                        <Text style={[styles.actionText, { color: PALETTE.error }]}>Cancel</Text>
                                    </TouchableOpacity>
                                )}
                                {item.status === 'Missed' && (
                                    <TouchableOpacity style={[styles.actionBtn, { backgroundColor: `${PALETTE.primary}15` }]}>
                                        <RefreshCw size={14} color={PALETTE.primary} />
                                        <Text style={[styles.actionText, { color: PALETTE.primary }]}>Reschedule</Text>
                                    </TouchableOpacity>
                                )}
                            </View>
                        </View>
                    ))
                )}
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

    // Tabs
    tabContainer: { flexDirection: 'row', marginHorizontal: SPACING.l, borderRadius: BORDER_RADIUS.l, padding: 4, marginBottom: SPACING.m },
    tab: {
        flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
        paddingVertical: 10, borderRadius: BORDER_RADIUS.m, gap: 6,
    },
    tabText: { fontSize: FONT_SIZE.s },
    tabBadge: { minWidth: 22, height: 22, borderRadius: 11, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 6 },
    tabBadgeText: { fontSize: 10, fontWeight: '800' },

    // Content
    scrollContent: { paddingHorizontal: SPACING.l, paddingBottom: SPACING.xl },
    card: { padding: SPACING.l, borderRadius: BORDER_RADIUS.xxl, marginBottom: SPACING.m, borderWidth: 1 },
    cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: SPACING.m },
    serviceName: { fontSize: FONT_SIZE.l, fontWeight: '700', flex: 1 },
    statusPill: {
        flexDirection: 'row', alignItems: 'center', gap: 4,
        paddingHorizontal: 10, paddingVertical: 5, borderRadius: BORDER_RADIUS.round,
    },
    statusText: { fontSize: 11, fontWeight: '700' },
    detailRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 6 },
    detailText: { fontSize: FONT_SIZE.s },
    divider: { height: 1, width: '100%', marginVertical: SPACING.m },
    cardFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    price: { fontSize: FONT_SIZE.xl, fontWeight: '800' },
    actionBtn: {
        flexDirection: 'row', alignItems: 'center', gap: 6,
        paddingVertical: 8, paddingHorizontal: 14, borderRadius: BORDER_RADIUS.round,
    },
    actionText: { fontSize: FONT_SIZE.s, fontWeight: '700' },

    // Empty
    emptyState: { alignItems: 'center', justifyContent: 'center', paddingVertical: 60 },
    emptyEmoji: { fontSize: 48, marginBottom: SPACING.m },
    emptyTitle: { fontSize: FONT_SIZE.l, fontWeight: '800', marginBottom: SPACING.s },
    emptyDesc: { fontSize: FONT_SIZE.s, textAlign: 'center', paddingHorizontal: SPACING.xl, lineHeight: 22 },
});

export default ServiceHistoryScreen;
