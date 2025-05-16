import React from 'react';
import { View, Platform, Dimensions } from 'react-native';
import { Button } from 'react-native-paper';
import AdaptiveText from './AdaptiveText';
import { useNetworkStatus } from '../../hooks/useNetworkStatus';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

export const NetworkStatus = () => {
    const { isConnected, isLoading, errorMessage, checkConnection } = useNetworkStatus();

    if (isLoading) {
        return null;
    }

    if (!isConnected) {
        return (
            <View
                className="absolute top-0 left-0 right-0 bg-[#ff4444] items-center z-[1000]"
                style={{
                    padding: screenWidth * 0.024,
                }}
            >
                <AdaptiveText size="base" className2="text-white">
                    {errorMessage || 'No internet connection'}
                </AdaptiveText>
                <Button
                    className="bg-theme-secondary"
                    mode="contained"
                    onPress={() => {
                        if (Platform.OS === 'web') {
                            window.location.reload();
                        } else {
                            checkConnection();
                        }
                    }}
                    style={{
                        marginTop: screenHeight * 0.012,
                        width: screenWidth * 0.35,
                    }}
                >
                    <AdaptiveText size="base" className2="text-white">
                        Refresh
                    </AdaptiveText>
                </Button>
            </View>
        );
    }

    return null;
};
