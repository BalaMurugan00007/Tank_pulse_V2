import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import database from '@react-native-firebase/database';
import auth from '@react-native-firebase/auth';

const COLORS = {
    background: '#0F172A',
    cardHighlight: '#1E293B',
    primary: '#3B82F6',
    textPrimary: '#F8FAFC',
    textSecondary: '#94A3B8',
    border: '#334155',
    success: '#10B981',
};

const AddDeviceScreen = ({ navigation }: any) => {
    const [deviceName, setDeviceName] = useState('');
    const [loading, setLoading] = useState(false);

    const generateId = () => {
        return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
    };

    const handleAddDevice = async () => {
        if (!deviceName.trim()) {
            Alert.alert('Error', 'Please enter a device name (e.g., Home Tank)');
            return;
        }

        const user = auth().currentUser;
        if (!user) return;

        setLoading(true);
        try {
            const deviceId = generateId();
            const deviceSecret = generateId();

            // STEP 2: Write to Database (IMPORTANT - TWO PLACES)

            // A) Root Device Record (Used by backend to verify)
            await database().ref(`devices/${deviceId}`).set({
                userId: user.uid,
                deviceSecret: deviceSecret,
                createdAt: database.ServerValue.TIMESTAMP,
            });

            // B) User Device Mapping (Used by app to fetch devices)
            await database().ref(`users/${user.uid}/devices/${deviceId}`).set({
                name: deviceName,
                lastSeen: 0,
                addedAt: database.ServerValue.TIMESTAMP,
            });

            Alert.alert(
                'Device Added',
                `Device ID: ${deviceId}\nSecret: ${deviceSecret}\n\nSave these credentials for your ESP32!`,
                [
                    { text: 'OK', onPress: () => navigation.goBack() }
                ]
            );
        } catch (error: any) {
            Alert.alert('Error', error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Add New Device</Text>
            <Text style={styles.subtitle}>Register your ESP32 device to start monitoring.</Text>

            <View style={styles.inputContainer}>
                <Text style={styles.label}>Device Name</Text>
                <TextInput
                    style={styles.input}
                    placeholder="e.g. Living Room Tank"
                    placeholderTextColor={COLORS.textSecondary}
                    value={deviceName}
                    onChangeText={setDeviceName}
                />
            </View>

            <TouchableOpacity style={styles.button} onPress={handleAddDevice} disabled={loading}>
                {loading ? (
                    <ActivityIndicator color="#FFF" />
                ) : (
                    <Text style={styles.buttonText}>Generate Credentials & Add</Text>
                )}
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
        padding: 24,
        justifyContent: 'center',
    },
    title: {
        fontSize: 28,
        fontWeight: '800',
        color: COLORS.textPrimary,
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 16,
        color: COLORS.textSecondary,
        marginBottom: 48,
    },
    inputContainer: {
        marginBottom: 24,
    },
    label: {
        fontSize: 14,
        color: COLORS.textSecondary,
        marginBottom: 8,
        fontWeight: '600',
    },
    input: {
        backgroundColor: COLORS.cardHighlight,
        borderRadius: 12,
        padding: 16,
        fontSize: 16,
        color: COLORS.textPrimary,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    button: {
        backgroundColor: COLORS.success,
        padding: 16,
        borderRadius: 12,
        alignItems: 'center',
        marginTop: 24,
    },
    buttonText: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: '700',
    },
});

export default AddDeviceScreen;
