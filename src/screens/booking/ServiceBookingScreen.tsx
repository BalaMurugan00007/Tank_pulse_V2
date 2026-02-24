import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTheme, SPACING, FONT_SIZE, BORDER_RADIUS, PALETTE } from '../../constants/theme';
import { ArrowLeft, Check, MapPin, ArrowRight } from 'lucide-react-native';

const { width } = Dimensions.get('window');

const ServiceBookingScreen = () => {
    const { colors } = useTheme();
    const navigation = useNavigation();

    // Mock Data
    const dates = [
        { day: 'Mon', date: 14 },
        { day: 'Tue', date: 15 },
        { day: 'Wed', date: 16 },
        { day: 'Thu', date: 17 },
        { day: 'Fri', date: 18 },
    ];
    const [selectedDate, setSelectedDate] = useState(14);

    const timeSlots = [
        { id: 1, time: '08:00 AM - 10:00 AM', status: 'available' },
        { id: 2, time: '10:00 AM - 12:00 PM', status: 'selected' },
        { id: 3, time: '01:00 PM - 03:00 PM', status: 'available' },
        { id: 4, time: '03:00 PM - 05:00 PM', status: 'disabled' },
    ];
    const [selectedSlot, setSelectedSlot] = useState(2);

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <ArrowLeft size={24} color={colors.text} />
                </TouchableOpacity>
                <Text style={[styles.headerTitle, { color: colors.text }]}>Select Date & Time</Text>
                <View style={{ width: 24 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                {/* Progress Bar */}
                <View style={styles.progressContainer}>
                    <View style={styles.progressHeader}>
                        <Text style={[styles.stepText, { color: colors.textSecondary }]}>Step 2 of 3</Text>
                        <Text style={[styles.stepDetail, { color: PALETTE.primary }]}>Booking details</Text>
                    </View>
                    <View style={[styles.track, { backgroundColor: colors.surfaceHighlight }]}>
                        <View style={[styles.bar, { backgroundColor: PALETTE.primary, width: '66%' }]} />
                    </View>
                </View>

                {/* Date Selector */}
                <Text style={[styles.sectionTitle, { color: colors.text }]}>Select Date</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.dateScroll}>
                    {dates.map((item) => {
                        const isSelected = selectedDate === item.date;
                        return (
                            <TouchableOpacity
                                key={item.date}
                                style={[
                                    styles.dateCard,
                                    { backgroundColor: isSelected ? PALETTE.primary : colors.surface }
                                ]}
                                onPress={() => setSelectedDate(item.date)}
                            >
                                <Text style={[styles.dayText, { color: isSelected ? '#000' : colors.textSecondary }]}>{item.day}</Text>
                                <Text style={[styles.dateText, { color: isSelected ? '#000' : colors.text }]}>{item.date}</Text>
                            </TouchableOpacity>
                        );
                    })}
                </ScrollView>

                {/* Time Slots */}
                <Text style={[styles.sectionTitle, { color: colors.text }]}>Available Slots</Text>
                <View style={styles.slotsGrid}>
                    {timeSlots.map((slot) => {
                        const isSelected = selectedSlot === slot.id;
                        const isDisabled = slot.status === 'disabled';

                        let bg = colors.surface;
                        let border = 'transparent';
                        let textColor = colors.text;

                        if (isSelected) {
                            bg = 'rgba(0, 209, 255, 0.15)'; // Primary with opacity
                            border = PALETTE.primary;
                            textColor = PALETTE.primary;
                        } else if (isDisabled) {
                            bg = 'transparent';
                            textColor = colors.textSecondary;
                            border = colors.surfaceHighlight;
                        }

                        return (
                            <TouchableOpacity
                                key={slot.id}
                                disabled={isDisabled}
                                style={[styles.slotCard, { backgroundColor: bg, borderColor: border }]}
                                onPress={() => setSelectedSlot(slot.id)}
                            >
                                <Text style={[styles.slotText, { color: isDisabled ? colors.textTertiary : textColor }]}>
                                    {slot.time}
                                </Text>
                                {isSelected && (
                                    <View style={[styles.checkCircle, { backgroundColor: PALETTE.primary }]}>
                                        <Check size={10} color="#000" />
                                    </View>
                                )}
                            </TouchableOpacity>
                        );
                    })}
                </View>

                {/* Location Card */}
                <View style={[styles.locationCard, { backgroundColor: colors.surface }]}>
                    <View style={styles.locationIconBox}>
                        <MapPin size={20} color={colors.text} />
                    </View>
                    <View style={styles.locationInfo}>
                        <View style={styles.locationHeader}>
                            <Text style={[styles.locationLabel, { color: colors.textSecondary }]}>SERVICE LOCATION</Text>
                            <Text style={[styles.changeLink, { color: PALETTE.primary }]}>Change</Text>
                        </View>
                        <Text style={[styles.locationName, { color: colors.text }]}>Home / Primary</Text>
                        <Text style={[styles.locationAddr, { color: colors.textSecondary }]}>123 Innovation Blvd, Apt 4B</Text>
                    </View>
                </View>
            </ScrollView>

            {/* Bottom Footer */}
            <View style={[styles.footer, { backgroundColor: colors.surface, borderTopColor: colors.border }]}>
                <View style={styles.footerRow}>
                    <View>
                        <Text style={[styles.estimateLabel, { color: colors.textSecondary }]}>Total Estimate</Text>
                        <Text style={[styles.priceValue, { color: colors.text }]}>$45.00</Text>
                    </View>
                    <TouchableOpacity>
                        <Text style={[styles.breakdownLink, { color: PALETTE.primary }]}>View Breakdown</Text>
                    </TouchableOpacity>
                </View>

                <TouchableOpacity style={[styles.confirmButton, { backgroundColor: PALETTE.error }]}>
                    <Text style={styles.confirmBtnText}>Confirm Slot</Text>
                    <ArrowRight size={20} color="#fff" />
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: SPACING.xxl, // Match HomeScreen padding
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: SPACING.l,
        marginBottom: SPACING.l,
    },
    backButton: {
        padding: SPACING.s,
        marginLeft: -SPACING.s,
    },
    headerTitle: {
        fontSize: FONT_SIZE.l,
        fontWeight: 'bold',
    },
    scrollContent: {
        paddingHorizontal: SPACING.l,
        paddingBottom: 120, // Space for footer
    },
    progressContainer: {
        marginBottom: SPACING.xl,
    },
    progressHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: SPACING.s,
    },
    stepText: {
        fontSize: FONT_SIZE.s,
    },
    stepDetail: {
        fontSize: FONT_SIZE.s,
        fontWeight: '600',
    },
    track: {
        height: 6,
        borderRadius: 3,
        overflow: 'hidden',
    },
    bar: {
        height: '100%',
        borderRadius: 3,
    },
    sectionTitle: {
        fontSize: FONT_SIZE.l,
        fontWeight: 'bold',
        marginBottom: SPACING.m,
    },
    dateScroll: {
        gap: SPACING.m,
        paddingBottom: SPACING.l,
    },
    dateCard: {
        width: 60,
        height: 80,
        borderRadius: 30, // Pill shape
        justifyContent: 'center',
        alignItems: 'center',
    },
    dayText: {
        fontSize: FONT_SIZE.xs,
        marginBottom: 4,
    },
    dateText: {
        fontSize: FONT_SIZE.xl,
        fontWeight: 'bold',
    },
    slotsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        marginBottom: SPACING.xl,
    },
    slotCard: {
        width: '48%',
        paddingVertical: SPACING.m,
        paddingHorizontal: SPACING.s,
        borderRadius: BORDER_RADIUS.l,
        borderWidth: 1,
        marginBottom: SPACING.m,
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
    },
    slotText: {
        fontSize: FONT_SIZE.s - 2,
        fontWeight: '600',
        textAlign: 'center',
    },
    checkCircle: {
        position: 'absolute',
        right: 6,
        top: '50%',
        marginTop: -9, // half of height (18/2)
        width: 18,
        height: 18,
        borderRadius: 9,
        justifyContent: 'center',
        alignItems: 'center',
    },
    locationCard: {
        flexDirection: 'row',
        padding: SPACING.m,
        borderRadius: BORDER_RADIUS.xl,
        alignItems: 'center',
    },
    locationIconBox: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(255,255,255,0.1)',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: SPACING.m,
    },
    locationInfo: {
        flex: 1,
    },
    locationHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 4,
    },
    locationLabel: {
        fontSize: 10,
        fontWeight: 'bold',
        letterSpacing: 0.5,
    },
    changeLink: {
        fontSize: FONT_SIZE.xs,
        fontWeight: 'bold',
    },
    locationName: {
        fontSize: FONT_SIZE.m,
        fontWeight: 'bold',
        marginBottom: 2,
    },
    locationAddr: {
        fontSize: FONT_SIZE.s,
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: SPACING.l,
        borderTopWidth: 1,
        paddingBottom: SPACING.xl, // Safe area
    },
    footerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        marginBottom: SPACING.m,
    },
    estimateLabel: {
        fontSize: FONT_SIZE.s,
        marginBottom: 4,
    },
    priceValue: {
        fontSize: 28,
        fontWeight: 'bold',
    },
    breakdownLink: {
        fontSize: FONT_SIZE.s,
        fontWeight: '600',
        marginBottom: 6,
    },
    confirmButton: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: SPACING.m,
        borderRadius: BORDER_RADIUS.l,
    },
    confirmBtnText: {
        color: '#fff',
        fontSize: FONT_SIZE.l,
        fontWeight: 'bold',
        marginRight: SPACING.s,
    },
});

export default ServiceBookingScreen;
