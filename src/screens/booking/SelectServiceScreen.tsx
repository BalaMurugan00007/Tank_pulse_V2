import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Dimensions, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTheme, SPACING, FONT_SIZE, BORDER_RADIUS, PALETTE } from '../../constants/theme';
import { ArrowLeft, ArrowRight, Brush, ShieldCheck, Wrench, Radio, Check, MapPin, CreditCard, Banknote, Calendar } from 'lucide-react-native';

const { width } = Dimensions.get('window');

const SelectServiceScreen = () => {
    const { colors } = useTheme();
    const navigation = useNavigation<any>();

    // --- State Management ---
    const [step, setStep] = useState(1); // 1: Service, 2: Date/Time, 3: Review

    // Step 1 State
    const [selectedService, setSelectedService] = useState('cleaning');

    // Step 2 State
    const [selectedDate, setSelectedDate] = useState(14);
    const [selectedSlot, setSelectedSlot] = useState(2);

    // Step 3 State
    const [paymentMethod, setPaymentMethod] = useState<'card' | 'cash'>('card');

    // --- Mock Data ---
    const services = [
        {
            id: 'cleaning',
            title: 'Deep Cleaning',
            description: 'Full mechanized cleaning & sludge removal using AI-driven robots.',
            icon: <Brush size={24} color={PALETTE.primary} />,
        },
        {
            id: 'inspection',
            title: 'Health Inspection',
            description: 'Water quality testing (TDS, pH) and structural integrity check.',
            icon: <ShieldCheck size={24} color={PALETTE.primary} />,
        },
        {
            id: 'repair',
            title: 'Repair & Maintenance',
            description: 'Fix leaks, motor issues, valve replacements, or pipe damage.',
            icon: <Wrench size={24} color={PALETTE.primary} />,
        },
        {
            id: 'iot',
            title: 'IoT Sensor Install',
            description: 'Install TankPulse IoT sensors for real-time monitoring.',
            icon: <Radio size={24} color={PALETTE.primary} />,
        },
    ];

    const dates = [
        { day: 'Mon', date: 14 },
        { day: 'Tue', date: 15 },
        { day: 'Wed', date: 16 },
        { day: 'Thu', date: 17 },
        { day: 'Fri', date: 18 },
    ];

    const timeSlots = [
        { id: 1, time: '08:00 AM - 10:00 AM', status: 'available' },
        { id: 2, time: '10:00 AM - 12:00 PM', status: 'selected' },
        { id: 3, time: '01:00 PM - 03:00 PM', status: 'available' },
        { id: 4, time: '03:00 PM - 05:00 PM', status: 'disabled' },
    ];

    // --- Handlers ---
    const handleBack = () => {
        if (step > 1) {
            setStep(step - 1);
        } else {
            navigation.goBack();
        }
    };

    const handleContinue = () => {
        if (step === 1) {
            setStep(2);
        } else if (step === 2) {
            setStep(3);
        } else {
            // Confirm Final Booking
            Alert.alert(
                "Booking Confirmed!",
                "Your tank service has been successfully scheduled.",
                [{ text: "OK", onPress: () => navigation.navigate("Home") }]
            );
        }
    };

    const getHeaderTitle = () => {
        switch (step) {
            case 1: return 'Select Service';
            case 2: return 'Select Date & Time';
            case 3: return 'Review Booking';
            default: return 'Booking';
        }
    };

    // --- Render Content ---
    const renderStep1Content = () => (
        <>
            <Text style={[styles.title, { color: colors.text }]}>What do you need help with?</Text>
            <Text style={[styles.subtitle, { color: colors.primary }]}>
                Choose a service to maintain your tank health.
            </Text>

            <View style={styles.listContainer}>
                {services.map((service) => {
                    const isSelected = selectedService === service.id;
                    return (
                        <TouchableOpacity
                            key={service.id}
                            style={[
                                styles.serviceCard,
                                {
                                    backgroundColor: colors.surface,
                                    borderColor: isSelected ? PALETTE.primary : 'transparent',
                                    borderWidth: isSelected ? 1 : 0
                                }
                            ]}
                            onPress={() => setSelectedService(service.id)}
                        >
                            <View style={[styles.iconContainer, { backgroundColor: 'rgba(0, 209, 255, 0.1)' }]}>
                                {service.icon}
                            </View>

                            <View style={styles.textContainer}>
                                <Text style={[styles.serviceTitle, { color: colors.text }]}>{service.title}</Text>
                                <Text style={[styles.serviceDesc, { color: colors.textSecondary }]}>
                                    {service.description}
                                </Text>
                            </View>

                            <View style={[
                                styles.radioCircle,
                                {
                                    borderColor: isSelected ? PALETTE.primary : colors.textTertiary,
                                    borderWidth: isSelected ? 6 : 1.5
                                }
                            ]} />
                        </TouchableOpacity>
                    );
                })}
            </View>
        </>
    );

    const renderStep2Content = () => (
        <>
            <Text style={[styles.sectionTitle, { color: colors.text, marginTop: SPACING.s }]}>Select Date</Text>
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

            <Text style={[styles.sectionTitle, { color: colors.text }]}>Available Slots</Text>
            <View style={styles.slotsGrid}>
                {timeSlots.map((slot) => {
                    const isSelected = selectedSlot === slot.id;
                    const isDisabled = slot.status === 'disabled';

                    let bg = colors.surface;
                    let border = 'transparent';
                    let textColor = colors.text;

                    if (isSelected) {
                        bg = 'rgba(0, 209, 255, 0.15)';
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

            <View style={{ height: 100 }} />
        </>
    );

    const renderStep3Content = () => (
        <>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Booking Summary</Text>

            <View style={[styles.summaryCard, { backgroundColor: colors.surface }]}>
                {/* Service Item */}
                <View style={styles.summaryRow}>
                    <View style={styles.summaryIconBox}>
                        <Brush size={20} color={PALETTE.primary} />
                    </View>
                    <View style={styles.summaryDetails}>
                        <Text style={[styles.summaryTitle, { color: colors.text }]}>Deep Cleaning</Text>
                        <Text style={[styles.summarySub, { color: colors.textSecondary }]}>Full mechanized cleaning</Text>
                    </View>
                    <Text style={[styles.summaryPrice, { color: colors.text }]}>$40.00</Text>
                </View>

                <View style={[styles.divider, { backgroundColor: colors.border }]} />

                {/* Date & Time */}
                <View style={styles.summaryRow}>
                    <View style={[styles.summaryIconBox, { backgroundColor: 'rgba(255,255,255,0.05)' }]}>
                        <Calendar size={20} color={colors.textSecondary} />
                    </View>
                    <View style={styles.summaryDetails}>
                        <Text style={[styles.summaryTitle, { color: colors.text }]}>Mon 14, Oct</Text>
                        <Text style={[styles.summarySub, { color: colors.textSecondary }]}>10:00 AM - 12:00 PM</Text>
                    </View>
                </View>

                <View style={[styles.divider, { backgroundColor: colors.border }]} />

                {/* Location */}
                <View style={styles.summaryRow}>
                    <View style={[styles.summaryIconBox, { backgroundColor: 'rgba(255,255,255,0.05)' }]}>
                        <MapPin size={20} color={colors.textSecondary} />
                    </View>
                    <View style={styles.summaryDetails}>
                        <Text style={[styles.summaryTitle, { color: colors.text }]}>Home / Primary</Text>
                        <Text style={[styles.summarySub, { color: colors.textSecondary }]}>123 Innovation Blvd</Text>
                    </View>
                </View>
            </View>

            <Text style={[styles.sectionTitle, { color: colors.text, marginTop: SPACING.l }]}>Payment Method</Text>

            <View style={styles.paymentContainer}>
                <TouchableOpacity
                    style={[
                        styles.paymentCard,
                        {
                            backgroundColor: colors.surface,
                            borderColor: paymentMethod === 'card' ? PALETTE.primary : 'transparent',
                            borderWidth: paymentMethod === 'card' ? 1 : 0
                        }
                    ]}
                    onPress={() => setPaymentMethod('card')}
                >
                    <CreditCard size={24} color={paymentMethod === 'card' ? PALETTE.primary : colors.textSecondary} />
                    <Text style={[styles.paymentText, { color: colors.text }]}>Credit Card</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[
                        styles.paymentCard,
                        {
                            backgroundColor: colors.surface,
                            borderColor: paymentMethod === 'cash' ? PALETTE.primary : 'transparent',
                            borderWidth: paymentMethod === 'cash' ? 1 : 0
                        }
                    ]}
                    onPress={() => setPaymentMethod('cash')}
                >
                    <Banknote size={24} color={paymentMethod === 'cash' ? PALETTE.primary : colors.textSecondary} />
                    <Text style={[styles.paymentText, { color: colors.text }]}>Pay on Service</Text>
                </TouchableOpacity>
            </View>

            <View style={[styles.billCard, { backgroundColor: colors.surface, marginTop: SPACING.l }]}>
                <View style={styles.billRow}>
                    <Text style={{ color: colors.textSecondary }}>Subtotal</Text>
                    <Text style={{ color: colors.text }}>$40.00</Text>
                </View>
                <View style={styles.billRow}>
                    <Text style={{ color: colors.textSecondary }}>Tax (5%)</Text>
                    <Text style={{ color: colors.text }}>$2.00</Text>
                </View>
                <View style={[styles.divider, { backgroundColor: colors.border, marginVertical: SPACING.s }]} />
                <View style={styles.billRow}>
                    <Text style={{ color: colors.text, fontWeight: 'bold', fontSize: FONT_SIZE.l }}>Total Amount</Text>
                    <Text style={{ color: PALETTE.primary, fontWeight: 'bold', fontSize: FONT_SIZE.l }}>$42.00</Text>
                </View>
            </View>

            <View style={{ height: 100 }} />
        </>
    );

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={handleBack} style={styles.backButton}>
                    <ArrowLeft size={24} color={colors.text} />
                </TouchableOpacity>
                <Text style={[styles.headerTitle, { color: colors.text }]}>
                    {getHeaderTitle()}
                </Text>
                <View style={{ width: 24 }} />
            </View>

            {/* Progress Dots */}
            <View style={styles.progressContainer}>
                {[1, 2, 3].map((s) => (
                    <View
                        key={s}
                        style={[
                            styles.progressDot,
                            {
                                backgroundColor: step >= s ? PALETTE.primary : colors.surfaceHighlight,
                                width: step === s ? 32 : 12
                            }
                        ]}
                    />
                ))}
            </View>

            {/* Scroll Content */}
            <ScrollView contentContainerStyle={styles.scrollContent}>
                {step === 1 && renderStep1Content()}
                {step === 2 && renderStep2Content()}
                {step === 3 && renderStep3Content()}
            </ScrollView>

            {/* Footer */}
            <View style={[
                styles.footer,
                step >= 2 ? { backgroundColor: colors.surface, borderTopWidth: 1, borderTopColor: colors.border } : { backgroundColor: 'transparent' }
            ]}>
                {step === 1 ? (
                    <TouchableOpacity
                        style={[styles.continueButton, { backgroundColor: PALETTE.primary }]}
                        onPress={handleContinue}
                    >
                        <Text style={[styles.continueButtonText, { color: '#000' }]}>Continue</Text>
                        <ArrowRight size={20} color="#000" />
                    </TouchableOpacity>
                ) : step === 2 ? (
                    <View>
                        <View style={styles.footerRow}>
                            <View>
                                <Text style={[styles.estimateLabel, { color: colors.textSecondary }]}>Total Estimate</Text>
                                <Text style={[styles.priceValue, { color: colors.text }]}>$45.00</Text>
                            </View>
                            <TouchableOpacity>
                                <Text style={[styles.breakdownLink, { color: PALETTE.primary }]}>View Breakdown</Text>
                            </TouchableOpacity>
                        </View>

                        <TouchableOpacity
                            style={[styles.continueButton, { backgroundColor: PALETTE.primary, width: '100%' }]}
                            onPress={handleContinue}
                        >
                            <Text style={[styles.continueButtonText, { color: '#000' }]}>Review Booking</Text>
                            <ArrowRight size={20} color="#000" />
                        </TouchableOpacity>
                    </View>
                ) : (
                    // Step 3 Footer
                    <TouchableOpacity
                        style={[styles.continueButton, { backgroundColor: PALETTE.error, width: '100%' }]}
                        onPress={handleContinue}
                    >
                        <Text style={[styles.continueButtonText, { color: '#fff' }]}>Confirm & Pay</Text>
                        <Check size={20} color="#fff" />
                    </TouchableOpacity>
                )}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: SPACING.xxl,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: SPACING.l,
        marginBottom: SPACING.s,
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
        paddingBottom: 120,
    },
    progressContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 8,
        marginBottom: SPACING.l,
    },
    progressDot: {
        height: 6,
        borderRadius: 3,
        // width handled dynamically
    },
    // Step 1 Styles
    title: {
        fontSize: FONT_SIZE.xxxl,
        fontWeight: 'bold',
        marginBottom: SPACING.s,
        lineHeight: 40,
    },
    subtitle: {
        fontSize: FONT_SIZE.m,
        marginBottom: SPACING.xl,
    },
    listContainer: {
        gap: SPACING.m,
    },
    serviceCard: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: SPACING.m,
        borderRadius: BORDER_RADIUS.xl,
    },
    iconContainer: {
        width: 48,
        height: 48,
        borderRadius: BORDER_RADIUS.round,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: SPACING.m,
    },
    textContainer: {
        flex: 1,
        marginRight: SPACING.s,
    },
    serviceTitle: {
        fontSize: FONT_SIZE.l,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    serviceDesc: {
        fontSize: FONT_SIZE.s,
        lineHeight: 20,
    },
    radioCircle: {
        width: 24,
        height: 24,
        borderRadius: 12,
    },
    // Step 2 Styles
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
        borderRadius: 30,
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
        marginTop: -9,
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
    // Step 3 Styles
    summaryCard: {
        padding: SPACING.m,
        borderRadius: BORDER_RADIUS.l,
        marginBottom: SPACING.l,
    },
    summaryRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: SPACING.s,
    },
    summaryIconBox: {
        width: 36,
        height: 36,
        borderRadius: BORDER_RADIUS.round,
        backgroundColor: 'rgba(0, 209, 255, 0.1)',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: SPACING.m,
    },
    summaryDetails: {
        flex: 1,
    },
    summaryTitle: {
        fontSize: FONT_SIZE.m,
        fontWeight: '600',
        marginBottom: 2,
    },
    summarySub: {
        fontSize: FONT_SIZE.s,
    },
    summaryPrice: {
        fontSize: FONT_SIZE.m,
        fontWeight: 'bold',
    },
    divider: {
        height: 1,
        width: '100%',
        marginVertical: 4,
    },
    paymentContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: SPACING.m,
    },
    paymentCard: {
        width: '48%',
        padding: SPACING.m,
        borderRadius: BORDER_RADIUS.l,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
    },
    paymentText: {
        marginTop: SPACING.s,
        fontSize: FONT_SIZE.s,
        fontWeight: '600',
    },
    billCard: {
        padding: SPACING.m,
        borderRadius: BORDER_RADIUS.l,
    },
    billRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    // Footer
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: SPACING.l,
        paddingBottom: SPACING.xl + 10,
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
    continueButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: SPACING.m,
        borderRadius: BORDER_RADIUS.round,
    },
    continueButtonText: {
        fontSize: FONT_SIZE.l,
        fontWeight: 'bold',
        marginRight: SPACING.s,
    },
});

export default SelectServiceScreen;
