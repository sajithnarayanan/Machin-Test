import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

type Props = {
  icon: any;
  title: string;
  value: string;
  description: string;
};

export const IconTextRow = ({ icon, title, value, description }: Props) => {
  return (
    <View style={styles.row}>
      <Ionicons name={icon} size={20} color="#16A34A" />
      <View style={{ marginLeft: 12 }}>
        <Text style={styles.title}>
          {title} • {value}
        </Text>
        <Text style={styles.desc}>{description}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    marginTop: 14,
  },
  title: {
    fontWeight: '600',
    color: '#111827',
  },
  desc: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },
});
