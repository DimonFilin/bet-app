import React, { useEffect } from 'react';
import { View, Text, Image } from 'react-native';
import Animated, { 
    useAnimatedStyle, 
    useSharedValue, 
    withTiming,
    Easing,
    runOnJS
} from 'react-native-reanimated';

const Notification = ({ 
    type = 'success', // success, error, info
    title,
    message,
    icon,
    duration = 3000,
    onHide
}) => {
    const translateY = useSharedValue(-100);
    const opacity = useSharedValue(0);

    const getStyles = () => {
        switch (type) {
            case 'success':
                return {
                    container: 'bg-green-500',
                    icon: require('../../assets/icons/success.png')
                };
            case 'error':
                return {
                    container: 'bg-red-500',
                    icon: require('../../assets/icons/error.png')
                };
            case 'info':
                return {
                    container: 'bg-blue-500',
                    icon: require('../../assets/icons/info.png')
                };
            default:
                return {
                    container: 'bg-blue-500',
                    icon: require('../../assets/icons/info.png')
                };
        }
    };

    const styles = getStyles();

    const animatedStyle = useAnimatedStyle(() => {
        return {
            transform: [{ translateY: translateY.value }],
            opacity: opacity.value
        };
    });

    useEffect(() => {
        // Показываем уведомление
        translateY.value = withTiming(0, {
            duration: 300,
            easing: Easing.out(Easing.ease)
        });
        opacity.value = withTiming(1, {
            duration: 300
        });

        // Скрываем через duration
        const timer = setTimeout(() => {
            translateY.value = withTiming(-100, {
                duration: 300,
                easing: Easing.in(Easing.ease)
            });
            opacity.value = withTiming(0, {
                duration: 300
            }, () => {
                runOnJS(onHide)();
            });
        }, duration);

        return () => clearTimeout(timer);
    }, []);

    return (
        <Animated.View
            style={animatedStyle}
            className={`absolute top-0 left-0 right-0 z-50 ${styles.container}`}
        >
            <View className="flex-row items-center p-4">
                <Image
                    source={icon || styles.icon}
                    className="w-8 h-8 mr-3"
                    resizeMode="contain"
                />
                <View className="flex-1">
                    <Text className="text-lg font-bold text-white">{title}</Text>
                    {message && (
                        <Text className="text-sm text-white opacity-90">{message}</Text>
                    )}
                </View>
            </View>
        </Animated.View>
    );
};

export default Notification; 