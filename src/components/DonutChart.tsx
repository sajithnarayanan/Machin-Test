import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Canvas, Path, Skia } from '@shopify/react-native-skia';

interface DataItem {
    label: string;
    value: number;
    color: string;
}

interface DonutChartProps {
    data: DataItem[];
    size?: number;
    strokeWidth?: number;
}

export const DonutChart: React.FC<DonutChartProps> = ({
    data,
    size = 150,
    strokeWidth = 20
}) => {
    const radius = (size - strokeWidth) / 2;
    const center = size / 2;
    const total = data.reduce((acc, item) => acc + item.value, 0);

    let currentAngle = 0;

    return (
        <View style={{ width: size, height: size }}>
            <Canvas style={{ flex: 1 }}>
                {data.map((item, index) => {
                    const sweepAngle = (item.value / total) * 360;
                    const path = Skia.Path.Make();

                    // Using arcTo to draw segments
                    path.addArc(
                        { x: strokeWidth / 2, y: strokeWidth / 2, width: size - strokeWidth, height: size - strokeWidth },
                        currentAngle - 90, // Start at top
                        sweepAngle
                    );

                    currentAngle += sweepAngle;

                    return (
                        <Path
                            key={index}
                            path={path}
                            color={item.color}
                            style="stroke"
                            strokeWidth={strokeWidth}
                            strokeCap="butt"
                        />
                    );
                })}
            </Canvas>
        </View>
    );
};
