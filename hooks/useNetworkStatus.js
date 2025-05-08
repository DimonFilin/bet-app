import { useEffect, useState } from 'react';
import NetInfo from '@react-native-community/netinfo';

export const useNetworkStatus = () => {
    const [isConnected, setIsConnected] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        let isMounted = true;

        const checkNetworkStatus = async () => {
            try {
                const state = await NetInfo.fetch();

                if (isMounted) {
                    setIsConnected(state.isConnected);
                    setIsLoading(false);
                }

                const unsubscribe = NetInfo.addEventListener(state => {
                    if (isMounted) {
                        setIsConnected(state.isConnected);
                    }
                });

                return () => {
                    if (unsubscribe) {
                        unsubscribe();
                    }
                };
            } catch (error) {
                console.warn('Ошибка при проверке сети:', error);
                if (isMounted) {
                    setIsConnected(false);
                    setIsLoading(false);
                }
            }
        };

        checkNetworkStatus();

        return () => {
            isMounted = false;
        };
    }, []);

    return { isConnected, isLoading };
};
