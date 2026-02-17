import React, { useState } from 'react';
import { View, Text, TouchableOpacity, LayoutAnimation, Platform, UIManager } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { styles } from '../screens/styles';

if (
  Platform.OS === 'android' &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

interface AccordionProps {
  title: string;
  iconName: keyof typeof Ionicons.glyphMap;
  children: React.ReactNode;
  initialOpen?: boolean;
}

export const Accordion: React.FC<AccordionProps> = ({
  title,
  iconName,
  children,
  initialOpen = false,
}) => {
  const [open, setOpen] = useState(initialOpen);

  const toggle = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setOpen(!open);
  };

  return (
    <View style={styles.card}>
      <TouchableOpacity onPress={toggle} style={styles.accordionItem}>
        <View style={styles.accordionIconBox}>
          <Ionicons name={iconName} size={20} color="#16A34A" />
        </View>
        <View style={styles.accordionContent}>
          <Text style={styles.accordionTitle}>{title}</Text>
        </View>
        <Ionicons
          name={open ? 'chevron-up' : 'chevron-down'}
          size={20}
          color="#6B7280"
        />
      </TouchableOpacity>

      {open && (
        <View style={styles.accordionDetails}>
          {children}
        </View>
      )}
    </View>
  );
};
