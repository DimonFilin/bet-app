import { Animated } from 'react-native';

export const handleFocus = (setIsFocused, setPlaceholderText, labelAnim, placeholderText) => {
    setIsFocused(true);
    setPlaceholderText(placeholderText);
    Animated.timing(labelAnim, {
        toValue: 1,
        duration: 150,
        useNativeDriver: false,
    }).start();
};

export const handleBlur = (value, setIsFocused, setPlaceholderText, labelAnim, placeholderText) => {
    if (!value) {
        setPlaceholderText(placeholderText);
        Animated.timing(labelAnim, {
            toValue: 0,
            duration: 150,
            useNativeDriver: false,
        }).start();
    }
    setIsFocused(false);
};
