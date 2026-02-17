import React, { useMemo } from 'react';
import { Dimensions } from 'react-native';
import { Canvas, Path, Skia } from '@shopify/react-native-skia';

type NavPoint = {
  date: string;
  nav: number;
};

type NavChartProps = {
  data: NavPoint[];
};

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export const NavChart: React.FC<NavChartProps> = ({ data }) => {
  const width = SCREEN_WIDTH - 64; // Card padding adjustment
  const height = 140;

  if (!Array.isArray(data) || data.length === 0) return null;

  const values = data.map(d => d.nav);
  const max = Math.max(...values);
  const min = Math.min(...values);
  const range = max - min || 1;

  const path = Skia.Path.Make();

  data.forEach((item, index) => {
    const x =
      data.length === 1
        ? width / 2
        : (index / (data.length - 1)) * width;

    const y = height - ((item.nav - min) / range) * height;

    if (index === 0) {
      path.moveTo(x, y);
    } else {
      path.lineTo(x, y);
    }
  });

  return (
    <Canvas style={{ width, height }}>
      <Path
        path={path}
        color="#16A34A"
        style="stroke"
        strokeWidth={2}
        strokeCap="round"
        strokeJoin="round"
      />
    </Canvas>
  );
};
