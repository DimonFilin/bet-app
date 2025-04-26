import { View, Text, TouchableOpacity, Image } from 'react-native';
import { Platform, StatusBar } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '../../dataConnection/AuthContext';
import { useEffect, useState, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { api } from '../../dataConnection/apiRequests';
import { API_URL } from '@env';
import moneyImage from '../../assets/icons/money.png';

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
        // try {
        //     await api.put(`/user/user/${user.id}/add-money`, { sum: 10 });
        //     await checkForUser();
        // } catch (error) {
        //     console.error('Error adding money:', error);
        // }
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
        <View style={{ marginTop: statusBarHeight * -0.6 }} className="flex-row items-center justify-between px-4 py-3 bg-theme-base min-h-[70px]">
            {showBackButton ? (
                <>
                    <TouchableOpacity onPress={handleGoBack} className='w-[25%]'>
                        <Image
                            source={require('../../assets/icons/back.png')}
                            className='mt-1 w-[12px] h-[20.5px]'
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
                <Text className="mr-2 text-white">{money}gg</Text>
                <TouchableOpacity onPress={handleAddMoney}>
                    <Image
                        source={moneyImage}
                        style={{ width: 34, height: 34, marginRight: 8 }}
                        resizeMode="contain"
                    />
                </TouchableOpacity>
            </View>
        </View>
    );
}