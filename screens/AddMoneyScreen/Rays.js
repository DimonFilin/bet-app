import Svg, { Path } from 'react-native-svg';
import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, Easing } from 'react-native';
import PropTypes from 'prop-types';

const Rays = ({ width, height }) => {
    const spinValue = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.loop(
            Animated.timing(spinValue, {
                toValue: 1,
                duration: 2000,
                easing: Easing.linear,
                useNativeDriver: true,
            })
        ).start();
    }, []);

    const spin = spinValue.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '360deg'],
    });

    const createRayPath = angle => {
        const centerX = width / 2;
        const centerY = height / 2;
        const length = width * 0.7;
        const widthAtCenter = 25;
        const widthAtEnd = 1;

        const startX = centerX - length * Math.cos((angle * Math.PI) / 180);
        const startY = centerY - length * Math.sin((angle * Math.PI) / 180);
        const endX = centerX + length * Math.cos((angle * Math.PI) / 180);
        const endY = centerY + length * Math.sin((angle * Math.PI) / 180);

        return `M ${startX} ${startY} 
            Q ${centerX} ${centerY - widthAtCenter}, ${endX} ${endY}
            Q ${centerX} ${centerY + widthAtEnd}, ${startX} ${startY}`;
    };

    return (
        <View style={[styles.container, { width, height }]}>
            <Animated.View style={[styles.raysContainer, { transform: [{ rotate: spin }] }]}>
                <Svg width={width} height={height}>
                    <Path
                        d={createRayPath(45)}
                        fill="rgba(242, 177, 49, 0.3)"
                        stroke="rgba(242, 177, 49, 0.5)"
                        strokeWidth="1"
                    />
                    <Path
                        d={createRayPath(-45)}
                        fill="rgba(242, 177, 49, 0.3)"
                        stroke="rgba(242, 177, 49, 0.5)"
                        strokeWidth="1"
                    />
                </Svg>
            </Animated.View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        position: 'absolute',

        left: -15,
        right: 0,
        bottom: -10,
        justifyContent: 'center',
        alignItems: 'center',
    },
    raysContainer: {
        position: 'absolute',
        width: '100%',
        height: '100%',
    },
});

Rays.propTypes = {
    width: PropTypes.number,
    height: PropTypes.number,
};

Rays.defaultProps = {
    width: 200,
    height: 200,
};

export default Rays;
