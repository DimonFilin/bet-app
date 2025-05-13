import { useEffect, useState, useRef } from 'react';
import NetInfo from '@react-native-community/netinfo';
import { useNavigation } from '@react-navigation/native';

export const checkInternetConnection = async () => {
    try {
        const netInfo = await NetInfo.fetch();

        if (!netInfo.isConnected) {
            return false;
        }

        const endpoints = [
            'https://8.8.8.8',
            'https://www.google.com',
            'https://www.cloudflare.com',
        ];

        for (const endpoint of endpoints) {
            try {
                const controller = new AbortController();
                const timeoutId = setTimeout(() => controller.abort(), 5000);

                const response = await fetch(endpoint, {
                    method: 'HEAD',
                    signal: controller.signal,
                });

                clearTimeout(timeoutId);

                if (response.ok) {
                    return true;
                }
            } catch (error) {
                continue;
            }
        }

        return false;
    } catch (error) {
        return false;
    }
};

export const useNetworkStatus = () => {
    const [isConnected, setIsConnected] = useState(true);
    const [isLoading, setIsLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState('');
    const navigation = useNavigation();
    const prevConnectionState = useRef(true);

    const reloadCurrentScreen = () => {
        const currentRoute = navigation.getCurrentRoute();
        if (currentRoute) {
            navigation.reset({
                index: 0,
                routes: [{ name: currentRoute.name, params: currentRoute.params }],
            });
        }
    };

    const checkConnection = async () => {
        try {
            setIsLoading(true);
            const hasInternet = await checkInternetConnection();
            
            if (hasInternet && !prevConnectionState.current) {
                reloadCurrentScreen();
            }
            
            prevConnectionState.current = hasInternet;
            setIsConnected(hasInternet);
            setErrorMessage(hasInternet ? '' : 'No internet connection');
        } catch (error) {
            console.error('Connection check failed:', error);
            setIsConnected(false);
            setErrorMessage('Connection check failed');
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        checkConnection();
        const interval = setInterval(checkConnection, 10000);

        return () => clearInterval(interval);
    }, []);

    return {
        isConnected,
        isLoading,
        errorMessage,
        checkConnection,
    };
};
