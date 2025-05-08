import { Animated } from 'react-native';

export const handleConfirmFocus = (
    setIsConfirmFocused,
    setConfirmPlaceholderText,
    confirmLabelAnim
) => {
    setIsConfirmFocused(true);
    setConfirmPlaceholderText('Confirm password');
    Animated.timing(confirmLabelAnim, {
        toValue: 1,
        duration: 150,
        useNativeDriver: false,
    }).start();
};

export const handleConfirmBlur = (
    confirmPassword,
    setIsConfirmFocused,
    setConfirmPlaceholderText,
    confirmLabelAnim
) => {
    if (!confirmPassword) {
        setConfirmPlaceholderText('Confirm password');
        Animated.timing(confirmLabelAnim, {
            toValue: 0,
            duration: 150,
            useNativeDriver: false,
        }).start();
    }
    setIsConfirmFocused(false);
};
