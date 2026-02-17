import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface BarData {
    label: string;
    value: number;
    color: string;
}

interface BarChartProps {
    data: BarData[];
}

export const BarChart: React.FC<BarChartProps> = ({ data }) => {
    const maxValue = Math.max(...data.map(d => d.value));

    return (
        <View style={styles.container}>
            {data.map((item, index) => (
                <View key={index} style={styles.barColumn}>
                    <Text style={styles.barValue}>{item.value}%</Text>
                    <View
                        style={[
                            styles.bar,
                            {
                                height: (item.value / maxValue) * 100,
                                backgroundColor: item.color,
                            },
                        ]}
                    />
                    <Text style={styles.barLabel}>{item.label}</Text>
                </View>
            ))}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'flex-end',
        height: 150,
        marginTop: 20,
    },
    barColumn: {
        alignItems: 'center',
        width: 60,
    },
    bar: {
        width: 20,
        borderTopLeftRadius: 4,
        borderTopRightRadius: 4,
        marginBottom: 8,
    },
    barLabel: {
        fontSize: 10,
        color: '#6B7280',
        textAlign: 'center',
    },
    barValue: {
        fontSize: 12,
        fontWeight: '600',
        color: '#1F2937',
        marginBottom: 4,
    },
});
