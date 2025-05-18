import { useEffect, useState } from 'react';
import { Dimensions } from 'react-native';

export const useScreenType = () => {
    const [isLargeSquareScreen, setIsLargeSquareScreen] = useState(false);
    const [screenDimensions, setScreenDimensions] = useState({
        width: Dimensions.get('window').width,
        height: Dimensions.get('window').height,
    });

    useEffect(() => {
        const updateScreenDimensions = () => {
            const { width, height } = Dimensions.get('window');
            setScreenDimensions({ width, height });
            const screenRatio = height / width;
            setIsLargeSquareScreen(screenRatio < 1.2 && width > 700);
        };

        updateScreenDimensions();

        const subscription = Dimensions.addEventListener('change', updateScreenDimensions);

        return () => {
            subscription.remove();
        };
    }, []);

    return {
        isLargeSquareScreen,
        screenDimensions,
    };
};
