import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Platform, KeyboardAvoidingView, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ArrowLeft, Eye, EyeOff } from 'lucide-react-native';
import { useTheme, SPACING, FONT_SIZE, BORDER_RADIUS, PALETTE } from '../../constants/theme';
import { useAuthStore } from '../../store/authStore';
import auth from '@react-native-firebase/auth';

const LoginScreen = () => {
    const { colors } = useTheme();
    const navigation = useNavigation<any>();
    const { login } = useAuthStore();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const handleLogin = async () => {
        if (!email || !password) {
            Alert.alert("Error", "Please enter both email and password.");
            return;
        }

        try {
            const userCredential = await auth().signInWithEmailAndPassword(email.trim(), password);
            const user = {
                email: userCredential.user.email || email,
                firstName: 'User',
                lastName: 'Demo',
                uid: userCredential.user.uid
            };
            await login(user);
            navigation.replace('Home');
        } catch (error: any) {
            let msg = error.message;
            if (error.code === 'auth/invalid-email') msg = 'Invalid email address';
            if (error.code === 'auth/user-not-found' || error.code === 'auth/invalid-credential') msg = 'Invalid email or password';
            if (error.code === 'auth/wrong-password') msg = 'Incorrect password';
            Alert.alert('Authentication Error', msg);
        }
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

                <Text style={[styles.headerTitle, { color: colors.text }]}>Welcome Back</Text>
                <Text style={[styles.headerSubtitle, { color: colors.textSecondary }]}>
                    Sign in to continue monitoring your tanks
                </Text>

                {/* Form */}
                <View style={styles.form}>

                    {/* Email */}
                    <View style={styles.inputGroup}>
                        <Text style={[styles.label, { color: colors.text }]}>Email</Text>
                        <TextInput
                            style={[styles.input, { backgroundColor: inputBg, color: colors.text, borderColor: colors.border }]}
                            placeholder="john@example.com"
                            placeholderTextColor={placeholderColor}
                            keyboardType="email-address"
                            autoCapitalize="none"
                            value={email}
                            onChangeText={setEmail}
                        />
                    </View>

                    {/* Password */}
                    <View style={styles.inputGroup}>
                        <Text style={[styles.label, { color: colors.text }]}>Password</Text>
                        <View style={[styles.passwordContainer, { backgroundColor: inputBg, borderColor: colors.border }]}>
                            <TextInput
                                style={[styles.passwordInput, { color: colors.text }]}
                                placeholder="Enter your password"
                                placeholderTextColor={placeholderColor}
                                secureTextEntry={!showPassword}
                                value={password}
                                onChangeText={setPassword}
                            />
                            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                                {showPassword ?
                                    <EyeOff size={20} color={colors.textSecondary} /> :
                                    <Eye size={20} color={colors.textSecondary} />
                                }
                            </TouchableOpacity>
                        </View>
                        <TouchableOpacity style={styles.forgotPassword}>
                            <Text style={{ color: colors.primary, fontSize: FONT_SIZE.xs }}>Forgot Password?</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Action Buttons */}
                    <TouchableOpacity
                        style={[styles.primaryButton, { backgroundColor: colors.primary }]}
                        onPress={handleLogin}
                    >
                        <Text style={[styles.primaryButtonText, { color: colors.primaryButtonText }]}>Log In</Text>
                    </TouchableOpacity>

                    <View style={styles.dividerContainer}>
                        <View style={[styles.dividerLine, { backgroundColor: colors.border }]} />
                        <Text style={[styles.dividerText, { color: colors.textSecondary }]}>or</Text>
                        <View style={[styles.dividerLine, { backgroundColor: colors.border }]} />
                    </View>

                    <TouchableOpacity style={[styles.outlinedButton, { borderColor: colors.primary }]}>
                        <Text style={[styles.outlinedButtonText, { color: colors.primary }]}>Sign in with Google</Text>
                    </TouchableOpacity>


                    <View style={styles.loginRow}>
                        <Text style={{ color: colors.textSecondary }}>Don't have an account? </Text>
                        <TouchableOpacity onPress={() => navigation.navigate('Register')}>
                            <Text style={{ color: colors.primary, fontWeight: 'bold' }}>Sign Up</Text>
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
        flexGrow: 1,
        justifyContent: 'center' // Center content vertically if form is short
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
        paddingVertical: SPACING.m,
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
    forgotPassword: {
        alignSelf: 'flex-end',
        marginTop: 8,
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
    loginRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: SPACING.l,
    }
});

export default LoginScreen;
