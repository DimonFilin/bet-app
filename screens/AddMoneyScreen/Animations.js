import React, { useRef, useLayoutEffect } from 'react';
import { Animated, Dimensions } from 'react-native';
import PropTypes from 'prop-types';

const getRandomNumber = (min, max) => {
    return Math.random() * (max - min) + min;
};

export const AnimatedCoin = ({ startPosition, onAnimationEnd, index, totalCoins }) => {
    const { width: SCREEN_WIDTH } = Dimensions.get('window');
    const translateX = useRef(new Animated.Value(0)).current;
    const translateY = useRef(new Animated.Value(0)).current;
    const rotate = useRef(new Animated.Value(0)).current;
    const scale = useRef(new Animated.Value(1)).current;
    const opacity = useRef(new Animated.Value(1)).current;
    const size = getRandomNumber(30, 50);

    useLayoutEffect(() => {
        const angle = getRandomNumber(0, 360);
        const distance = getRandomNumber(SCREEN_WIDTH * 0.1, SCREEN_WIDTH * 0.4);
        const randomX = Math.cos((angle * Math.PI) / 180) * distance;
        const randomY = Math.sin((angle * Math.PI) / 180) * distance;

        Animated.parallel([
            Animated.timing(translateX, {
                toValue: randomX,
                duration: 1000,
                useNativeDriver: true,
            }),
            Animated.timing(translateY, {
                toValue: randomY,
                duration: 1000,
                useNativeDriver: true,
            }),
            Animated.timing(rotate, {
                toValue: getRandomNumber(2, 5),
                duration: 1000,
                useNativeDriver: true,
            }),
            Animated.sequence([
                Animated.timing(scale, {
                    toValue: 1.2,
                    duration: 1000,
                    useNativeDriver: true,
                }),
                Animated.timing(scale, {
                    toValue: 1,
                    duration: 1000,
                    useNativeDriver: true,
                }),
            ]),
        ]).start(() => {
            if (index === totalCoins - 1) {
                Animated.timing(opacity, {
                    toValue: 0,
                    duration: 500,
                    useNativeDriver: true,
                }).start(onAnimationEnd);
            }
        });
    }, []);

    return (
        <Animated.Image
            source={require('../../assets/icons/coins-sm.png')}
            style={[
                {
                    width: size,
                    height: size * 0.72,
                    position: 'absolute',
                    ...startPosition,
                    opacity,
                    transform: [
                        { translateX },
                        { translateY },
                        {
                            rotate: rotate.interpolate({
                                inputRange: [0, 1],
                                outputRange: ['0deg', '360deg'],
                            }),
                        },
                        { scale },
                    ],
                },
            ]}
        />
    );
};

export const createCoins = count => {
    const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
    const COIN_CONTAINER_HEIGHT = SCREEN_HEIGHT * 0.4; // 40% от высоты экрана
    const COIN_START_Y = SCREEN_HEIGHT * 0.3; // 30% от верха экрана
    
    return Array(count)
        .fill(0)
        .map((_, index) => ({
            id: index,
            startPosition: {
                left: SCREEN_WIDTH / 2 - 25,
                top: COIN_START_Y,
            },
        }));
};

AnimatedCoin.propTypes = {
    startPosition: PropTypes.object.isRequired,
    onAnimationEnd: PropTypes.func.isRequired,
    index: PropTypes.number.isRequired,
    totalCoins: PropTypes.number.isRequired,
};

createCoins.propTypes = {
    count: PropTypes.number.isRequired,
};
