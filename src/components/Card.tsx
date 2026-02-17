import React from 'react';
import { View } from 'react-native';

export const Card: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <View
      style={{
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 16,
        marginBottom: 16,
        shadowColor: '#000',
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 3,
      }}
    >
      {children}
    </View>
  );
};
