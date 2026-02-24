import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Platform, KeyboardAvoidingView, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ArrowLeft, Eye, EyeOff } from 'lucide-react-native';
import { useTheme, SPACING, FONT_SIZE, BORDER_RADIUS, PALETTE } from '../../constants/theme';

const RegisterScreen = () => {
    const { colors } = useTheme();
    const navigation = useNavigation<any>();
    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState({ firstName: '', lastName: '', email: '', phone: '', password: '' });

    // --- Mock Email Service ---
    const sendMockEmail = (email: string, otp: string) => {
        console.log(`\n=== [MOCK EMAIL SERVICE] ===\nTo: ${email}\nOTP: ${otp}\n============================\n`);
    };

    const handleCreateAccount = () => {
        // 1. Basic Validation
        if (!formData.firstName || !formData.lastName || !formData.email || !formData.password) {
            Alert.alert("Missing Details", "Please fill in all required fields (Name, Email, Password).");
            return;
        }

        // 2. Generate Mock OTP
        const otp = Math.floor(1000 + Math.random() * 9000).toString(); // Random 4-digit OTP

        // 3. Send Mock Email
        sendMockEmail(formData.email, otp);

        // 4. Navigate to OTP Screen with params
        navigation.navigate('OTP', {
            email: formData.email,
            firstName: formData.firstName,
            lastName: formData.lastName,
            password: formData.password,
            generatedOtp: otp
        });
    };

    // Form colors
    const inputBg = colors.surface;
    const placeholderColor = colors.textTertiary;

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            style={[styles.container, { backgroundColor: colors.background }]}
        >
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                {/* Header */}
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                >
                    <ArrowLeft size={24} color={colors.text} />
                </TouchableOpacity>

                <Text style={[styles.headerTitle, { color: colors.text }]}>Create Account</Text>
                <Text style={[styles.headerSubtitle, { color: colors.textSecondary }]}>
                    Join TankPulse to start monitoring your water tanks
                </Text>

                {/* Form */}
                <View style={styles.form}>
                    {/* Name Row */}
                    <View style={styles.row}>
                        <View style={styles.flex1}>
                            <Text style={[styles.label, { color: colors.text }]}>First Name</Text>
                            <TextInput
                                style={[styles.input, { backgroundColor: inputBg, color: colors.text, borderColor: colors.border }]}
                                placeholder="John"
                                placeholderTextColor={placeholderColor}
                                value={formData.firstName}
                                onChangeText={(t) => setFormData({ ...formData, firstName: t })}
                            />
                        </View>
                        <View style={styles.gap} />
                        <View style={styles.flex1}>
                            <Text style={[styles.label, { color: colors.text }]}>Last Name</Text>
                            <TextInput
                                style={[styles.input, { backgroundColor: inputBg, color: colors.text, borderColor: colors.border }]}
                                placeholder="Doe"
                                placeholderTextColor={placeholderColor}
                                value={formData.lastName}
                                onChangeText={(t) => setFormData({ ...formData, lastName: t })}
                            />
                        </View>
                    </View>

                    {/* Email */}
                    <View style={styles.inputGroup}>
                        <Text style={[styles.label, { color: colors.text }]}>Email</Text>
                        <TextInput
                            style={[styles.input, { backgroundColor: inputBg, color: colors.text, borderColor: colors.border }]}
                            placeholder="john@example.com"
                            placeholderTextColor={placeholderColor}
                            keyboardType="email-address"
                            autoCapitalize="none"
                            value={formData.email}
                            onChangeText={(t) => setFormData({ ...formData, email: t })}
                        />
                    </View>

                    {/* Phone */}
                    <View style={styles.inputGroup}>
                        <Text style={[styles.label, { color: colors.text }]}>Phone Number</Text>
                        <TextInput
                            style={[styles.input, { backgroundColor: inputBg, color: colors.text, borderColor: colors.border }]}
                            placeholder="+91 98765 43210"
                            placeholderTextColor={placeholderColor}
                            onChangeText={(t) => setFormData({ ...formData, phone: t })}
                            value={formData.phone}
                        />
                    </View>

                    {/* Password */}
                    <View style={styles.inputGroup}>
                        <Text style={[styles.label, { color: colors.text }]}>Password</Text>
                        <View style={[styles.passwordContainer, { backgroundColor: inputBg, borderColor: colors.border }]}>
                            <TextInput
                                style={[styles.passwordInput, { color: colors.text }]}
                                placeholder="Create a password"
                                placeholderTextColor={placeholderColor}
                                secureTextEntry={!showPassword}
                                onChangeText={(t) => setFormData({ ...formData, password: t })}
                                value={formData.password}
                            />
                            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                                {showPassword ?
                                    <EyeOff size={20} color={colors.textSecondary} /> :
                                    <Eye size={20} color={colors.textSecondary} />
                                }
                            </TouchableOpacity>
                        </View>
                        <Text style={[styles.helperText, { color: colors.textTertiary }]}>At least 6 characters</Text>
                    </View>

                    {/* Confirm Password */}
                    <View style={styles.inputGroup}>
                        <Text style={[styles.label, { color: colors.text }]}>Confirm Password</Text>
                        <TextInput
                            style={[styles.input, { backgroundColor: inputBg, color: colors.text, borderColor: colors.border }]}
                            placeholder="Confirm your password"
                            placeholderTextColor={placeholderColor}
                            secureTextEntry={!showPassword}
                        />
                    </View>

                    {/* Code removed from here */}


                    {/* Action Buttons */}
                    <TouchableOpacity
                        style={[styles.primaryButton, { backgroundColor: colors.primary }]}
                        onPress={handleCreateAccount}
                    >
                        <Text style={[styles.primaryButtonText, { color: colors.primaryButtonText }]}>Create Account</Text>
                    </TouchableOpacity>

                    <View style={styles.dividerContainer}>
                        <View style={[styles.dividerLine, { backgroundColor: colors.border }]} />
                        <Text style={[styles.dividerText, { color: colors.textSecondary }]}>or</Text>
                        <View style={[styles.dividerLine, { backgroundColor: colors.border }]} />
                    </View>

                    <TouchableOpacity style={[styles.outlinedButton, { borderColor: colors.primary }]}>
                        <Text style={[styles.outlinedButtonText, { color: colors.primary }]}>Sign up with Google</Text>
                    </TouchableOpacity>

                    <Text style={[styles.termsText, { color: colors.textTertiary }]}>
                        By creating an account, you agree to our <Text style={{ color: colors.primary }}>Terms of Service</Text> and <Text style={{ color: colors.primary }}>Privacy Policy</Text>
                    </Text>

                    <View style={styles.loginRow}>
                        <Text style={{ color: colors.textSecondary }}>Already have an account? </Text>
                        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                            <Text style={{ color: colors.primary, fontWeight: 'bold' }}>Log In</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    scrollContent: {
        padding: SPACING.l,
        paddingBottom: SPACING.xxl,
    },
    backButton: {
        marginBottom: SPACING.m,
    },
    headerTitle: {
        fontSize: FONT_SIZE.xxl,
        fontWeight: 'bold',
        marginBottom: SPACING.s,
    },
    headerSubtitle: {
        fontSize: FONT_SIZE.m,
        marginBottom: SPACING.xl,
    },
    form: {
        gap: SPACING.m,
    },
    row: {
        flexDirection: 'row',
    },
    flex1: {
        flex: 1,
    },
    gap: {
        width: SPACING.m,
    },
    inputGroup: {
        marginBottom: SPACING.s,
    },
    label: {
        fontSize: FONT_SIZE.s,
        fontWeight: '600',
        marginBottom: SPACING.xs,
    },
    input: {
        paddingHorizontal: SPACING.m,
        paddingVertical: SPACING.m, // Taller inputs
        borderRadius: BORDER_RADIUS.m,
        borderWidth: 1,
        fontSize: FONT_SIZE.m,
    },
    passwordContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: SPACING.m,
        borderRadius: BORDER_RADIUS.m,
        borderWidth: 1,
    },
    passwordInput: {
        flex: 1,
        paddingVertical: SPACING.m,
        fontSize: FONT_SIZE.m,
    },
    helperText: {
        fontSize: FONT_SIZE.xs,
        marginTop: 4,
    },
    primaryButton: {
        paddingVertical: SPACING.m,
        borderRadius: BORDER_RADIUS.l,
        alignItems: 'center',
        marginTop: SPACING.s,
    },
    primaryButtonText: {
        fontSize: FONT_SIZE.l,
        fontWeight: 'bold',
    },
    dividerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: SPACING.m,
    },
    dividerLine: {
        flex: 1,
        height: 1,
    },
    dividerText: {
        paddingHorizontal: SPACING.m,
        fontSize: FONT_SIZE.s,
    },
    outlinedButton: {
        paddingVertical: SPACING.m,
        borderRadius: BORDER_RADIUS.l,
        alignItems: 'center',
        borderWidth: 1,
    },
    outlinedButtonText: {
        fontSize: FONT_SIZE.m,
        fontWeight: '600',
    },
    termsText: {
        fontSize: FONT_SIZE.xs,
        textAlign: 'center',
        marginTop: SPACING.m,
        lineHeight: 18,
    },
    loginRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: SPACING.l,
    }
});

export default RegisterScreen;
