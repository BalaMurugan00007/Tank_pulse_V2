import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { ArrowLeft, Timer } from 'lucide-react-native';
import { useTheme, SPACING, FONT_SIZE, BORDER_RADIUS } from '../../constants/theme';
import { useAuthStore } from '../../store/authStore';

const OTPScreen = () => {
    const { colors } = useTheme();
    const navigation = useNavigation<any>();
    const route = useRoute<any>();
    const { email, firstName, lastName, password, generatedOtp } = route.params || {};

    const [otp, setOtp] = useState(['', '', '', '']); // 4 digit OTP
    const [timer, setTimer] = useState(30); // 30 seconds
    const otpInputRefs = React.useRef<Array<TextInput | null>>([]);

    // ... useEffect ...
    const { login } = useAuthStore();

    useEffect(() => {
        const interval = setInterval(() => {
            setTimer((prev) => (prev > 0 ? prev - 1 : 0));
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    const handleOtpChange = (text: string, index: number) => {
        const newOtp = [...otp];
        newOtp[index] = text;
        setOtp(newOtp);

        // Auto focus next
        if (text && index < 3) {
            otpInputRefs.current[index + 1]?.focus();
        }
    };

    const handleVerify = async () => {
        const enteredOtp = otp.join('');

        // Verify against the OTP passed from previous screen (Mock backend verification)
        if (enteredOtp === generatedOtp) {
            // Verify success -> Create user in local DB via Zustand
            const newUser = {
                email: email || 'user@example.com',
                firstName: firstName || 'User',
                lastName: lastName || '',
            };
            await login(newUser);

            Alert.alert('Success', 'Email verified successfully!', [
                {
                    text: 'OK',
                    onPress: () => {
                        navigation.replace('Home');
                    }
                }
            ]);
        } else {
            Alert.alert('Error', 'Please enter a valid 4-digit OTP.');
        }
    };

    const handleResend = () => {
        setTimer(30);
        Alert.alert('OTP Resent', `A new OTP has been sent to ${email}`);
    };

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                <ArrowLeft size={24} color={colors.text} />
            </TouchableOpacity>

            <View style={styles.content}>
                <Text style={[styles.title, { color: colors.text }]}>Enter Verification Code</Text>
                <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
                    We have sent a 4-digit code to {email || 'your email'}.
                </Text>

                {/* OTP Inputs */}
                <View style={styles.otpContainer}>
                    {otp.map((digit, index) => (
                        <TextInput
                            key={index}
                            ref={(ref: any) => (otpInputRefs.current[index] = ref)}
                            style={[styles.otpInput, {
                                backgroundColor: colors.surface,
                                color: colors.text,
                                borderColor: colors.border
                            }]}
                            maxLength={1}
                            keyboardType="number-pad"
                            value={digit}
                            onChangeText={(text) => handleOtpChange(text, index)}
                        />
                    ))}
                </View>

                {/* Timer */}
                <View style={styles.timerContainer}>
                    <Timer size={16} color={colors.primary} />
                    <Text style={[styles.timerText, { color: colors.primary }]}>
                        00:{timer < 10 ? `0${timer}` : timer}
                    </Text>
                </View>

                {/* Verify Button */}
                <TouchableOpacity
                    style={[styles.verifyButton, { backgroundColor: colors.primary }]}
                    onPress={handleVerify}
                >
                    <Text style={[styles.verifyButtonText, { color: colors.primaryButtonText }]}>
                        Verify Code
                    </Text>
                </TouchableOpacity>

                {/* Resend */}
                <TouchableOpacity
                    disabled={timer > 0}
                    onPress={handleResend}
                    style={{ marginTop: SPACING.l }}
                >
                    <Text style={{
                        color: timer > 0 ? colors.textTertiary : colors.primary,
                        fontWeight: '600'
                    }}>
                        Resend Code
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: SPACING.l,
    },
    backButton: {
        marginBottom: SPACING.xl,
    },
    content: {
        alignItems: 'center',
    },
    title: {
        fontSize: FONT_SIZE.xxl,
        fontWeight: 'bold',
        marginBottom: SPACING.s,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: FONT_SIZE.m,
        textAlign: 'center',
        marginBottom: SPACING.xxl,
    },
    otpContainer: {
        flexDirection: 'row',
        gap: SPACING.m,
        marginBottom: SPACING.l,
    },
    otpInput: {
        width: 60,
        height: 60,
        borderRadius: BORDER_RADIUS.m,
        borderWidth: 1,
        fontSize: FONT_SIZE.xxl,
        textAlign: 'center',
        fontWeight: 'bold',
    },
    timerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: SPACING.xl,
    },
    timerText: {
        fontSize: FONT_SIZE.m,
        fontWeight: '600',
    },
    verifyButton: {
        width: '100%',
        paddingVertical: SPACING.m,
        borderRadius: BORDER_RADIUS.l,
        alignItems: 'center',
    },
    verifyButtonText: {
        fontSize: FONT_SIZE.l,
        fontWeight: 'bold',
    },
});

export default OTPScreen;
