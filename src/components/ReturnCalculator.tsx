import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity } from 'react-native';

interface ReturnCalculatorProps {
    initialRate?: number;
}

export const ReturnCalculator: React.FC<ReturnCalculatorProps> = ({ initialRate = 12 }) => {
    const [amount, setAmount] = useState('5000');
    const [years, setYears] = useState('5');
    const [rate, setRate] = useState((initialRate || 12).toString());
    const [mode, setMode] = useState<'SIP' | 'Lumpsum'>('SIP');

    const [totalVal, setTotalVal] = useState(0);

    useEffect(() => {
        const P = parseFloat(amount) || 0;
        const n = parseFloat(years) || 0;
        const r = parseFloat(rate) || 0;
        if (mode === 'SIP') {
            const monthlyRate = r / 12 / 100;
            const months = n * 12;
            const res = monthlyRate === 0 ? P * months : P * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate);
            setTotalVal(res);
        } else {
            setTotalVal(P * Math.pow(1 + r / 100, n));
        }
    }, [amount, years, rate, mode]);

    return (
        <View style={{ padding: 10 }}>
            <View style={{ flexDirection: 'row', marginBottom: 15, backgroundColor: '#F3F4F6', borderRadius: 8, padding: 4 }}>
                <TouchableOpacity style={{ flex: 1, padding: 8, backgroundColor: mode === 'SIP' ? '#FFF' : 'transparent', borderRadius: 6, alignItems: 'center' }} onPress={() => setMode('SIP')}>
                    <Text style={{ color: mode === 'SIP' ? '#16A34A' : '#6B7280', fontWeight: 'bold' }}>SIP</Text>
                </TouchableOpacity>
                <TouchableOpacity style={{ flex: 1, padding: 8, backgroundColor: mode === 'Lumpsum' ? '#FFF' : 'transparent', borderRadius: 6, alignItems: 'center' }} onPress={() => setMode('Lumpsum')}>
                    <Text style={{ color: mode === 'Lumpsum' ? '#16A34A' : '#6B7280', fontWeight: 'bold' }}>One-Time</Text>
                </TouchableOpacity>
            </View>

            <Text style={{ fontSize: 12, color: '#6B7280', marginBottom: 4 }}>Investment Amount</Text>
            <TextInput
                style={{ height: 45, borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 8, paddingHorizontal: 12, marginBottom: 15, fontSize: 16, color: '#000' }}
                keyboardType="numeric"
                value={amount}
                onChangeText={setAmount}
            />

            <View style={{ flexDirection: 'row', gap: 10 }}>
                <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 12, color: '#6B7280', marginBottom: 4 }}>Period (Years)</Text>
                    <TextInput
                        style={{ height: 45, borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 8, paddingHorizontal: 12, fontSize: 16, color: '#000' }}
                        keyboardType="numeric"
                        value={years}
                        onChangeText={setYears}
                    />
                </View>
                <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 12, color: '#6B7280', marginBottom: 4 }}>Expected Return (%)</Text>
                    <TextInput
                        style={{ height: 45, borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 8, paddingHorizontal: 12, fontSize: 16, color: '#000' }}
                        keyboardType="numeric"
                        value={rate}
                        onChangeText={setRate}
                    />
                </View>
            </View>

            <View style={{ marginTop: 20, backgroundColor: '#ECFDF5', padding: 15, borderRadius: 12 }}>
                <Text style={{ color: '#065F46', fontSize: 14 }}>Total Value</Text>
                <Text style={{ color: '#059669', fontSize: 24, fontWeight: 'bold' }}>₹{Math.round(totalVal).toLocaleString('en-IN')}</Text>
            </View>
        </View>
    );
};
