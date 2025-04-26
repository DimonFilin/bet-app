import React, { useEffect } from 'react';
import { View, Text, Image } from 'react-native';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withTiming,
    Easing,
    runOnJS
} from 'react-native-reanimated';
import { ModalSuccess, ModalError } from '../../assets/icons/icons';

const Notification = ({
    title,
    message,
    type = 'success',
    onClose,
    duration = 3000
}) => {
    const translateY = useSharedValue(-100);
    const opacity = useSharedValue(0);

    const getTypeStyles = () => {
        switch (type) {
            case 'success':
                return {
                    bg: 'bg-green-500',
                    text: 'text-black',
                    border: 'border-green-600'
                };
            case 'error':
                return {
                    bg: 'bg-theme-danger',
                    text: 'text-black',
                    border: 'border-theme-danger'
                };
            case 'info':
                return {
                    bg: 'bg-blue-500',
                    text: 'text-black',
                    border: 'border-blue-600'
                };
            default:
                return {
                    bg: 'bg-gray-500',
                    text: 'text-white',
                    border: 'border-gray-600'
                };
        }
    };

    const styles = getTypeStyles();

    const animatedStyle = useAnimatedStyle(() => {
        return {
            transform: [{ translateY: translateY.value }],
            opacity: opacity.value
        };
    });

    useEffect(() => {
        translateY.value = withTiming(0, {
            duration: 300,
            easing: Easing.out(Easing.ease)
        });
        opacity.value = withTiming(1, {
            duration: 300
        });

        const timer = setTimeout(() => {
            translateY.value = withTiming(-100, {
                duration: 300,
                easing: Easing.in(Easing.ease)
            });
            opacity.value = withTiming(0, {
                duration: 300
            }, () => {
                runOnJS(onClose)();
            });
        }, duration);

        return () => {
            clearTimeout(timer);
        };
    }, []);
    return (
        <Animated.View
            style={[animatedStyle, { position: 'absolute', top: 0, left: 0, right: 0 }]}
            className={`z-50 ${styles.bg} ${styles.border} border-b-2`}
        >
            <View className={`flex-row items-center p-4 ${styles.bg}`}>

                {type == 'success' ? (
                    <ModalSuccess width={24} height={24} />
                ) : (
                    <ModalError width={24} height={24} />
                )}
                <View className="flex-1 ml-4">
                    <Text className={`text-lg font-bold ${styles.text}`}>
                        {title}
                    </Text>
                    {message && (
                        <Text className={`text-sm ${styles.text}`}>
                            {message}
                        </Text>
                    )}
                </View>
            </View>
        </Animated.View>
    );
};

export default Notification; 