import { useState, useRef, useEffect } from 'react';
import { Animated } from 'react-native';

const ANIMATION_DURATION = 600;
const SPRING_FRICTION = 5;
const SPRING_TENSION = 25;

export const useMatchAnimation = (isSelected, isCalculatorOpen) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const expandAnimation = useRef(new Animated.Value(0)).current;
    const slideAnimation = useRef(new Animated.Value(0)).current;
    const scaleAnimation = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        if (isSelected && isCalculatorOpen) {
            setIsExpanded(true);
            animateExpand(true);
        } else {
            setIsExpanded(false);
            animateExpand(false);
        }
    }, [isSelected, isCalculatorOpen]);

    const animateExpand = expand => {
        Animated.parallel([
            Animated.timing(expandAnimation, {
                toValue: expand ? 1 : 0,
                duration: ANIMATION_DURATION,
                useNativeDriver: true,
            }),
            Animated.timing(slideAnimation, {
                toValue: expand ? 1 : 0,
                duration: ANIMATION_DURATION,
                useNativeDriver: true,
            }),
            Animated.spring(scaleAnimation, {
                toValue: expand ? 1 : 0,
                friction: SPRING_FRICTION,
                tension: SPRING_TENSION,
                useNativeDriver: true,
            }),
        ]).start();
    };

    const getAnimationStyles = (isLastMatch, isSecondLastMatch) => {
        const calculatorHeight = 0;
        const bottomPadding = 0;
        const additionalOffset = isLastMatch
            ? calculatorHeight + bottomPadding
            : isSecondLastMatch
              ? calculatorHeight / 2
              : 0;

        return {
            translateY: slideAnimation.interpolate({
                inputRange: [0, 1],
                outputRange: [0, -additionalOffset],
            }),
            calculatorTranslateY: expandAnimation.interpolate({
                inputRange: [0, 1],
                outputRange: [-50, 0],
            }),
            calculatorScale: scaleAnimation.interpolate({
                inputRange: [0, 1],
                outputRange: [0.8, 1],
            }),
            calculatorOpacity: expandAnimation.interpolate({
                inputRange: [0, 0.5, 1],
                outputRange: [0, 0.5, 1],
            }),
        };
    };

    return {
        isExpanded,
        setIsExpanded,
        getAnimationStyles,
    };
};
