import { View, Text, TouchableOpacity, Image, Dimensions } from 'react-native';
import { Platform, StatusBar } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '../../dataConnection/AuthContext';
import { useEffect, useState, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { API_URL } from '@env';
import moneyImage from '../../assets/icons/money.png';

const { width: screenWidth , height: screenHeight } = Dimensions.get('window');
export default function Header({ title = "no title", showBackButton = false }) {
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
            const response = await fetch(`${API_URL}/auth/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    email: user.email,
                    password: user.password,
                })
            });
            const data = await response.json();
            updateUser({ money: data.user.money });
            setMoney(data.user.money);
        } catch (error) {
            console.error('Error updating user data in header:', error);
        }
    };

    const handleAddMoney =  () => {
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
        <View style={{ marginTop: statusBarHeight * -0.6 }} className="flex-row items-center justify-between px-4 pt-3 bg-white xs:bg-blue-500 sm:bg-orange-500 md:bg-red-700 lg:bg-slate-500 min-h-[9%]">
            {showBackButton ? (
                <>
                    <TouchableOpacity onPress={handleGoBack} className='w-[25%]'>
                        <Image
                            source={require('../../assets/icons/back.png')}
                            className='mt-1 ml-1'
                            style={{ width: screenWidth * 0.03, height: screenHeight * 0.024 }}
                        />
                    </TouchableOpacity>
                    <Text className="flex-1 mx-2 ml-2 text-sm font-bold text-center text-white">
                        {title}
                    </Text>
                </>
            ) : (
                <Text className="text-xl font-bold text-white">{title}</Text>
            )}
            
            <View className="flex-row items-end">
                <Text className="text-body">{money}gg</Text>
                <TouchableOpacity onPress={handleAddMoney}>
                    <Image
                        source={moneyImage}
                        style={{ width: screenWidth * 0.090, height: screenHeight * 0.041, marginRight: 8 }}
                        resizeMode="contain"
                    />
                </TouchableOpacity>
            </View>
        </View>
    );
}