import React, { useEffect } from 'react';
import { View } from 'react-native';
import PropTypes from 'prop-types';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withTiming,
    Easing,
    runOnJS,
} from 'react-native-reanimated';
import { ModalSuccess, ModalError } from '../../assets/icons/icons';
import AdaptiveText from './AdaptiveText';

const Notification = ({ title, message, type = 'success', onClose, duration = 3000 }) => {
    const translateY = useSharedValue(-100);
    const opacity = useSharedValue(0);
    const getTypeStyles = () => {
        switch (type) {
            case 'success':
                return {
                    bg: 'bg-green-500',
                    border: 'border-green-600',
                };
            case 'error':
                return {
                    bg: 'bg-theme-danger',
                    border: 'border-theme-danger',
                };
            case 'info':
                return {
                    bg: 'bg-blue-500',
                    border: 'border-blue-600',
                };
            default:
                return {
                    bg: 'bg-gray-500',
                    border: 'border-gray-600',
                };
        }
    };
    const styles = getTypeStyles();
    const animatedStyle = useAnimatedStyle(() => {
        return {
            transform: [{ translateY: translateY.value }],
            opacity: opacity.value,
        };
    });

    useEffect(() => {
        translateY.value = withTiming(0, {
            duration: 300,
            easing: Easing.out(Easing.ease),
        });
        opacity.value = withTiming(1, {
            duration: 300,
        });

        const timer = setTimeout(() => {
            translateY.value = withTiming(-100, {
                duration: 300,
                easing: Easing.in(Easing.ease),
            });
            opacity.value = withTiming(
                0,
                {
                    duration: 300,
                },
                () => {
                    runOnJS(onClose)();
                }
            );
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
                    <AdaptiveText size="lg" className2="font-bold text-theme-primary">
                        {title}
                    </AdaptiveText>
                    {message && (
                        <AdaptiveText size="sm" className2="text-theme-primary">
                            {message}
                        </AdaptiveText>
                    )}
                </View>
            </View>
        </Animated.View>
    );
};

Notification.propTypes = {
    title: PropTypes.string.isRequired,
    message: PropTypes.string,
    type: PropTypes.oneOf(['success', 'error', 'info']),
    onClose: PropTypes.func.isRequired,
    duration: PropTypes.number,
};

Notification.defaultProps = {
    type: 'success',
    duration: 3000,
    message: '',
};

export default Notification;
