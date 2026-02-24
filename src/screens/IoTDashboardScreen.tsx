import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    FlatList,
    StatusBar,
    Dimensions,
    Animated,
    Easing,
    Alert,
    ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import auth from '@react-native-firebase/auth';
import database from '@react-native-firebase/database';
import { useNavigation } from '@react-navigation/native';
import { LineChart } from "react-native-chart-kit";
import MetricCard from '../components/MetricCard';
import { ArrowLeft } from 'lucide-react-native';
import { useTheme, PALETTE } from '../constants/theme';

const { width } = Dimensions.get('window');

interface Metric {
    id: string;
    title: string;
    value: number;
    unit: string;
    color: string;
    max: number;
}

const IoTDashboardScreen = () => {
    const { colors } = useTheme();
    const navigation = useNavigation<any>();

    // Create local mapping to adapt existing styles easily
    const COLORS = {
        background: colors.background,
        cardHighlight: colors.surface,
        primary: PALETTE.primary,
        success: PALETTE.success,
        warning: PALETTE.warning,
        danger: PALETTE.error,
        textPrimary: colors.text,
        textSecondary: colors.textSecondary,
        border: colors.border,
        primaryButtonText: colors.primaryButtonText,
    };
    const styles = getStyles(COLORS);

    const [isConnected, setIsConnected] = useState(false);
    const [loading, setLoading] = useState(true);
    const [deviceId, setDeviceId] = useState<string | null>(null);
    const [deviceName, setDeviceName] = useState<string>('No Device');
    const [turbidityData, setTurbidityData] = useState<number[]>([0, 0, 0, 0, 0, 0]);
    const [temperatureData, setTemperatureData] = useState<number[]>([0, 0, 0, 0, 0, 0]);
    const [selectedChart, setSelectedChart] = useState<'Turbidity' | 'Temperature'>('Temperature');

    const [metrics, setMetrics] = useState<Metric[]>([
        { id: '1', title: 'Turbidity', value: 0, unit: 'NTU', color: COLORS.warning, max: 100 },
        { id: '2', title: 'TDS Level', value: 0, unit: 'ppm', color: COLORS.primary, max: 500 },
        { id: '3', title: 'Temperature', value: 0, unit: '°C', color: COLORS.success, max: 100 },
        { id: '4', title: 'Water Level', value: 0, unit: '%', color: COLORS.success, max: 100 },
    ]);

    const [pulseAnim] = useState(new Animated.Value(1));

    useEffect(() => {
        const user = auth().currentUser;
        if (!user) return;

        const onDeviceChange = database()
            .ref(`users/${user.uid}/devices`)
            .on('value', snapshot => {
                if (snapshot.exists()) {
                    const devices = snapshot.val();
                    const id = Object.keys(devices)[0];
                    setDeviceId(id);
                    setDeviceName(devices[id].name || 'My Device');

                    const lastSeen = devices[id].lastSeen || 0;
                    const now = Date.now();
                    const fiveMinutes = 5 * 60 * 1000;
                    const isOnline = (now - lastSeen) < fiveMinutes;
                    setIsConnected(isOnline);

                } else {
                    setDeviceId(null);
                    setDeviceName('No Device Linked');
                    setIsConnected(false);
                }
                setLoading(false);
            });

        return () => database().ref(`users/${user.uid}/devices`).off('value', onDeviceChange);
    }, []);

    useEffect(() => {
        if (!deviceId) return;

        const user = auth().currentUser;
        if (!user) return;

        const path = `users/${user.uid}/devices/${deviceId}/readings`;

        const onReadingChange = database()
            .ref(path)
            .orderByKey()
            .limitToLast(1)
            .on('child_added', snapshot => {
                if (snapshot.exists()) {
                    const data = snapshot.val();
                    updateMetrics(data);
                    checkAlerts(data);
                    setIsConnected(true);
                }
            }, error => {
                console.error('FIREBASE READING ERROR:', error);
            });

        const onReadingAdded = database()
            .ref(`users/${user.uid}/devices/${deviceId}/readings`)
            .orderByKey()
            .limitToLast(10)
            .on('value', snapshot => {
                if (snapshot.exists()) {
                    const tData: number[] = [];
                    const tempData: number[] = [];
                    snapshot.forEach(child => {
                        const val = child.val();
                        tData.push(parseFloat(val.turbidity) || 0);
                        tempData.push(parseFloat(val.temperature) || 0);
                        return undefined;
                    });
                    setTurbidityData(tData);
                    setTemperatureData(tempData);
                }
            });

        return () => {
            if (user && deviceId) {
                database().ref(`users/${user.uid}/devices/${deviceId}/readings`).off('child_added', onReadingChange);
                database().ref(`users/${user.uid}/devices/${deviceId}/readings`).off('value', onReadingAdded);
            }
        };
    }, [deviceId]);

    const checkAlerts = (data: any) => {
        const depth = parseFloat(data.depth) || 0;
        const turbidity = parseFloat(data.turbidity) || 0;
        const temperature = parseFloat(data.temperature) || 0;

        if (depth > 95) {
            Alert.alert("Create Alert", "Tank is Full!");
        }
        if (depth < 10) {
            Alert.alert("Critical Alert", "Tank is Empty!");
        }
        if (turbidity > 50) {
            Alert.alert("Water Quality Alert", "Water is turbid/dirty!");
        }
        if (temperature > 45) {
            Alert.alert("High Temperature Alert", "Water temperature is too high (> 45°C)!");
        }
        if (temperature < 5) {
            Alert.alert("Low Temperature Alert", "Water temperature is too low (< 5°C)!");
        }
    };

    const updateMetrics = (data: any) => {
        setMetrics(prev => prev.map(m => {
            if (m.title === 'Turbidity') return { ...m, value: parseFloat(data.turbidity) || 0 };
            if (m.title === 'TDS Level') return { ...m, value: parseFloat(data.tds) || 0 };
            if (m.title === 'Temperature') {
                const temp = parseFloat(data.temperature) || 0;
                let color = PALETTE.success;
                if (temp < 20) color = PALETTE.primary;
                if (temp > 35) color = PALETTE.warning;
                if (temp > 40) color = PALETTE.error;
                return { ...m, value: temp, color };
            }
            if (m.title === 'Water Level') return { ...m, value: parseFloat(data.depth) || 0 };
            return m;
        }));
    };

    useEffect(() => {
        let animation: Animated.CompositeAnimation | null = null;
        if (isConnected) {
            animation = Animated.loop(
                Animated.sequence([
                    Animated.timing(pulseAnim, {
                        toValue: 1.2,
                        duration: 1000,
                        useNativeDriver: true,
                        easing: Easing.inOut(Easing.ease),
                    }),
                    Animated.timing(pulseAnim, {
                        toValue: 1,
                        duration: 1000,
                        useNativeDriver: true,
                        easing: Easing.inOut(Easing.ease),
                    }),
                ])
            );
            animation.start();
        } else {
            pulseAnim.setValue(1);
        }
        return () => {
            if (animation) animation.stop();
        };
    }, [isConnected, pulseAnim]);

    const getIcon = (id: string) => {
        switch (id) {
            case '1': return <Text style={{ fontSize: 20 }}>💧</Text>;
            case '2': return <Text style={{ fontSize: 20 }}>🧪</Text>;
            case '3': return <Text style={{ fontSize: 20 }}>🌡️</Text>;
            case '4': return <Text style={{ fontSize: 20 }}>🌊</Text>;
            default: return null;
        }
    };

    const renderHeader = () => (
        <View style={styles.headerContainer}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginRight: 16 }}>
                    <ArrowLeft color={COLORS.textPrimary} size={24} />
                </TouchableOpacity>
                <View>
                    <Text style={styles.headerTitle}>Water Quality</Text>
                    <Text style={styles.headerSubtitle}>{deviceName}</Text>
                </View>
            </View>
            <View style={{ flexDirection: 'row', gap: 8 }}>
                <View
                    style={[
                        styles.connectionButton,
                        { backgroundColor: isConnected ? COLORS.success + '20' : COLORS.cardHighlight },
                        isConnected && { borderColor: COLORS.success }
                    ]}
                >
                    <Animated.View
                        style={[
                            styles.statusIndicator,
                            {
                                backgroundColor: isConnected ? COLORS.success : COLORS.danger,
                                transform: [{ scale: isConnected ? pulseAnim : 1 }],
                            },
                        ]}
                    />
                    <Text style={[styles.connectionText, { color: isConnected ? COLORS.success : COLORS.textSecondary }]}>
                        {isConnected ? 'LIVE' : 'OFFLINE'}
                    </Text>
                </View>
            </View>
        </View>
    );

    if (loading) {
        return (
            <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
                <ActivityIndicator size="large" color={COLORS.primary} />
            </View>
        );
    }

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle={COLORS.background === '#FFFFFF' ? 'dark-content' : 'light-content'} backgroundColor={COLORS.background} />
            <View style={styles.container}>
                {renderHeader()}

                {(!deviceId) ? (
                    <View style={styles.emptyState}>
                        <Text style={styles.emptyText}>No device linked yet.</Text>
                        <TouchableOpacity
                            style={styles.addButton}
                            onPress={() => navigation.navigate('AddDevice')}
                        >
                            <Text style={styles.addButtonText}>+ Add New Device</Text>
                        </TouchableOpacity>
                    </View>
                ) : (
                    <View style={styles.gridContainer}>
                        <FlatList
                            data={metrics}
                            keyExtractor={item => item.id}
                            ListHeaderComponent={
                                <View style={{ marginBottom: 20, alignItems: 'center' }}>
                                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', width: '100%', paddingHorizontal: 4, marginBottom: 10 }}>
                                        <Text style={{ color: COLORS.textSecondary, alignSelf: 'center' }}>{selectedChart} Trend</Text>
                                        <View style={{ flexDirection: 'row', gap: 8 }}>
                                            <TouchableOpacity
                                                onPress={() => setSelectedChart('Temperature')}
                                                style={{
                                                    padding: 6,
                                                    backgroundColor: selectedChart === 'Temperature' ? COLORS.primary : COLORS.cardHighlight,
                                                    borderRadius: 8
                                                }}
                                            >
                                                <Text style={{ color: selectedChart === 'Temperature' ? COLORS.primaryButtonText : COLORS.textPrimary, fontSize: 12, fontWeight: '600' }}>Temp</Text>
                                            </TouchableOpacity>
                                            <TouchableOpacity
                                                onPress={() => setSelectedChart('Turbidity')}
                                                style={{
                                                    padding: 6,
                                                    backgroundColor: selectedChart === 'Turbidity' ? COLORS.primary : COLORS.cardHighlight,
                                                    borderRadius: 8
                                                }}
                                            >
                                                <Text style={{ color: selectedChart === 'Turbidity' ? COLORS.primaryButtonText : COLORS.textPrimary, fontSize: 12, fontWeight: '600' }}>Turbidity</Text>
                                            </TouchableOpacity>
                                        </View>
                                    </View>

                                    <LineChart
                                        data={{
                                            labels: [],
                                            datasets: [{
                                                data: selectedChart === 'Temperature'
                                                    ? (temperatureData.length > 0 ? temperatureData : [0])
                                                    : (turbidityData.length > 0 ? turbidityData : [0])
                                            }]
                                        }}
                                        width={width - 48}
                                        height={180}
                                        chartConfig={{
                                            backgroundColor: COLORS.cardHighlight,
                                            backgroundGradientFrom: COLORS.cardHighlight,
                                            backgroundGradientTo: COLORS.cardHighlight,
                                            decimalPlaces: 1,
                                            color: (opacity = 1) => selectedChart === 'Temperature'
                                                ? `rgba(239, 68, 68, ${opacity})`
                                                : `rgba(59, 130, 246, ${opacity})`,
                                            labelColor: (opacity = 1) => COLORS.textSecondary,
                                            style: { borderRadius: 16 },
                                            propsForDots: {
                                                r: "4",
                                                strokeWidth: "2",
                                                stroke: selectedChart === 'Temperature' ? COLORS.danger : COLORS.primary
                                            }
                                        }}
                                        bezier
                                        style={{ borderRadius: 16 }}
                                    />
                                </View>
                            }
                            renderItem={({ item }) => (
                                <View style={styles.gridItem}>
                                    <MetricCard
                                        title={item.title}
                                        value={item.value.toFixed(1)}
                                        unit={item.unit}
                                        color={item.color}
                                        icon={getIcon(item.id)}
                                    />
                                </View>
                            )}
                            numColumns={2}
                            columnWrapperStyle={styles.row}
                            contentContainerStyle={styles.listContent}
                        />
                    </View>
                )}

                <View style={styles.footer}>
                    <Text style={styles.footerText}>
                        Device ID: {deviceId || 'N/A'} {'\n'}
                        Last Sync: {isConnected ? new Date().toLocaleTimeString() : '--:--:--'}
                    </Text>
                </View>
            </View>
        </SafeAreaView>
    );
};

const getStyles = (COLORS: any) => StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    container: {
        flex: 1,
        paddingHorizontal: 24,
        paddingTop: 24,
    },
    headerContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 32,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: '800',
        color: COLORS.textPrimary,
        letterSpacing: -0.5,
    },
    headerSubtitle: {
        fontSize: 14,
        color: COLORS.textSecondary,
        fontWeight: '500',
        marginTop: 4,
    },
    connectionButton: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 20,
        backgroundColor: COLORS.cardHighlight,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    statusIndicator: {
        width: 8,
        height: 8,
        borderRadius: 4,
        marginRight: 8,
    },
    connectionText: {
        fontSize: 10,
        fontWeight: '700',
        letterSpacing: 1,
    },
    gridContainer: {
        flex: 1,
    },
    listContent: {
        paddingBottom: 24,
    },
    row: {
        justifyContent: 'space-between',
    },
    gridItem: {
        width: (width - 48 - 16) / 2,
        marginBottom: 16,
    },
    footer: {
        paddingVertical: 24,
        borderTopWidth: 1,
        borderTopColor: COLORS.border,
        alignItems: 'center',
    },
    footerText: {
        fontSize: 12,
        color: COLORS.textSecondary,
        textAlign: 'center',
        lineHeight: 18,
    },
    emptyState: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    emptyText: {
        color: COLORS.textSecondary,
        fontSize: 16,
        marginBottom: 20,
    },
    addButton: {
        backgroundColor: COLORS.primary,
        paddingHorizontal: 24,
        paddingVertical: 12,
        borderRadius: 8,
    },
    addButtonText: {
        color: COLORS.primaryButtonText,
        fontWeight: 'bold',
    },
});

export default IoTDashboardScreen;
