import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import i18n from '../utils/i18n';

type RiskLevel =
  | 'Low'
  | 'Low to Moderate'
  | 'Moderate'
  | 'Moderately High'
  | 'High'
  | 'Very High';

interface RiskometerProps {
  value?: string;
}

const levels = [
  { label: 'low', color: '#22C55E' },
  { label: 'lowToModerate', color: '#84CC16' },
  { label: 'moderate', color: '#EAB308' },
  { label: 'moderatelyHigh', color: '#F97316' },
  { label: 'high', color: '#EF4444' },
  { label: 'veryHigh', color: '#B91C1C' },
];

export const Riskometer: React.FC<RiskometerProps> = ({ value }) => {
  // Normalize value for lookup
  const normalizedValue = value?.toLowerCase().replace(/\s+/g, '') || '';

  const getLevelInfo = () => {
    if (normalizedValue.includes('veryhigh')) return levels[5];
    if (normalizedValue.includes('high')) return levels[4];
    if (normalizedValue.includes('moderatelyhigh')) return levels[3];
    if (normalizedValue.includes('moderate')) return levels[2];
    if (normalizedValue.includes('lowtomoderate')) return levels[1];
    return levels[0];
  };

  const activeLevel = getLevelInfo();

  return (
    <View style={styles.container}>
      {/* Segmented Bar */}
      <View style={styles.barContainer}>
        {levels.map((level, index) => (
          <View
            key={index}
            style={[
              styles.segment,
              { backgroundColor: level.color },
              index === 0 && styles.firstSegment,
              index === levels.length - 1 && styles.lastSegment,
            ]}
          />
        ))}
      </View>

      {/* Labels below bar */}
      <View style={styles.labelsContainer}>
        {levels.map((level, index) => (
          <Text key={index} style={styles.labelText}>
            {i18n.t(level.label)}
          </Text>
        ))}
      </View>

      {/* Descriptive Text */}
      <View style={styles.descriptionContainer}>
        <Text style={styles.descriptionText}>
          {i18n.t('riskDescription')}
        </Text>
      </View>

      {/* Result Badge */}
      <View style={[styles.badge, { backgroundColor: activeLevel.color }]}>
        <Text style={styles.badgeText}>
          {i18n.t(activeLevel.label)} {i18n.t('risk')}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: 10,
  },
  barContainer: {
    flexDirection: 'row',
    height: 12,
    width: '100%',
    paddingHorizontal: 10,
    marginBottom: 8,
  },
  segment: {
    flex: 1,
    marginHorizontal: 1,
  },
  firstSegment: {
    borderTopLeftRadius: 6,
    borderBottomLeftRadius: 6,
  },
  lastSegment: {
    borderTopRightRadius: 6,
    borderBottomRightRadius: 6,
  },
  labelsContainer: {
    flexDirection: 'row',
    width: '100%',
    paddingHorizontal: 5,
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  labelText: {
    fontSize: 8,
    color: '#374151',
    textAlign: 'center',
    width: 50,
    fontWeight: '500',
  },
  descriptionContainer: {
    marginBottom: 16,
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  descriptionText: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 18,
  },
  badge: {
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 8,
    minWidth: 140,
    alignItems: 'center',
  },
  badgeText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14,
  },
});
