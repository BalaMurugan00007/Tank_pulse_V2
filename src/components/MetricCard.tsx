import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../constants/theme';

interface MetricCardProps {
    title: string;
    value: string | number;
    unit: string;
    color: string;
    icon?: React.ReactNode;
}

const MetricCard: React.FC<MetricCardProps> = ({ title, value, unit, color, icon }) => {
    const { colors } = useTheme();
    return (
        <View style={[styles.card, { borderLeftColor: color, backgroundColor: colors.surface, borderColor: colors.border }]}>
            <View style={[styles.iconContainer, { backgroundColor: color + '20' }]}>
                {icon ? icon : <View style={[styles.iconIndicator, { backgroundColor: color }]} />}
            </View>
            <View style={styles.content}>
                <Text style={[styles.title, { color: colors.textSecondary }]}>{title}</Text>
                <Text style={[styles.value, { color: color }]}>
                    {value} <Text style={[styles.unit, { color: colors.textTertiary }]}>{unit}</Text>
                </Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        width: '100%',
        borderRadius: 16,
        padding: 16,
        marginBottom: 16,
        borderLeftWidth: 4,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.3,
        shadowRadius: 4.65,
        elevation: 8,
        borderWidth: 1,
    },
    iconContainer: {
        width: 32,
        height: 32,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 12,
    },
    iconIndicator: {
        width: 12,
        height: 12,
        borderRadius: 6,
    },
    content: {
        justifyContent: 'center',
    },
    title: {
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 4,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    value: {
        fontSize: 24,
        fontWeight: '700',
    },
    unit: {
        fontSize: 14,
        fontWeight: '500',
    },
});

export default MetricCard;
