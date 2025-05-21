import React, {
    View,
    TouchableOpacity,
    Image,
    useWindowDimensions,
    Platform,
    StatusBar,
} from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { useAuth } from '../../dataConnection/AuthContext';
import { useEffect, useState, useCallback } from 'react';
import { API_URL } from '@env';
import moneyImage from '../../assets/icons/money.png';
import AdaptiveText from './AdaptiveText';
import PropTypes from 'prop-types';
import { checkInternetConnection } from '../../hooks/useNetworkStatus';

const getMarginTop = (statusBarHeight, screenWidth) => {
    if (screenWidth >= 375) {
        return statusBarHeight * -0.6;
    }
    return statusBarHeight * 0;
};

const getMoneyImageSize = (screenWidth, screenHeight) => {
    const baseSize = screenWidth * 0.11;
    const maxHeight = screenHeight * 0.05;
    return Math.min(baseSize, maxHeight);
};

export default function Header({ title = '', showBackButton = false }) {
    const { width, height } = useWindowDimensions();
    const screenWidth = width;
    const screenHeight = height;

    const MONEY_IMAGE_SIZE = getMoneyImageSize(screenWidth, screenHeight);

    const statusBarHeight = Platform.OS === 'android' ? StatusBar.currentHeight : 0;
    const navigation = useNavigation();
    const { user, updateUser } = useAuth();
    const [money, setMoney] = useState(0);

    const handleGoBack = () => {
        if (navigation.canGoBack()) {
            navigation.goBack();
        } else {
            navigation.navigate('Matches');
        }
    };

    const checkForUser = async () => {
        try {
            const hasInternet = await checkInternetConnection();
            if (!hasInternet) {
                updateUser({ money: '--' });
                return;
            }
            const response = await fetch(`${API_URL}/auth/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    email: user.email,
                    password: user.password,
                }),
            });
            const data = await response.json();
            updateUser({ money: data.user.money });
            setMoney(data.user.money);
        } catch (error) {
            console.error('Error updating user data in header:', error);
        }
    };

    const handleAddMoney = () => {
        navigation.navigate('AddMoney');
    };

    useFocusEffect(
        useCallback(() => {
            checkForUser();
        }, [])
    );

    useEffect(() => {
        if (user) {
            setMoney(user.money);
        }
    }, [user?.money]);
    return (
        <View
            style={{ marginTop: getMarginTop(statusBarHeight, screenWidth) }}
            className="flex-row items-center justify-between px-[4%] pt-2 xs:pt-[9%]  min-h-[7%]"
        >
            {showBackButton ? (
                <View className="flex-row items-center justify-between flex-1">
                    <TouchableOpacity onPress={handleGoBack} className="w-[25%]">
                        <Image
                            source={require('../../assets/icons/back.png')}
                            className="mt-1 ml-1"
                            style={{ width: screenWidth * 0.03, height: screenHeight * 0.024 }}
                        />
                    </TouchableOpacity>
                    <View className="items-center flex-1">
                        <AdaptiveText
                            size="base"
                            className2="font-bold text-center text-theme-primary"
                        >
                            {title}
                        </AdaptiveText>
                    </View>
                </View>
            ) : (
                <AdaptiveText size="3xl" className2="font-bold text-theme-primary">
                    {title}
                </AdaptiveText>
            )}

            <View className="flex-row items-end">
                <AdaptiveText size="sm" className2="mr-2 text-theme-primary">
                    {money} gg
                </AdaptiveText>
                <TouchableOpacity onPress={handleAddMoney}>
                    <Image
                        source={moneyImage}
                        style={{
                            width: MONEY_IMAGE_SIZE,
                            height: MONEY_IMAGE_SIZE,
                            marginRight: 8,
                        }}
                        resizeMode="contain"
                    />
                </TouchableOpacity>
            </View>
        </View>
    );
}

Header.propTypes = {
    title: PropTypes.string,
    showBackButton: PropTypes.bool,
};
