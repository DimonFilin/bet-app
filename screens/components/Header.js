import { View, Text, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Platform, StatusBar } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '../../dataConnection/AuthContext';
import { useEffect, useState, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { api } from '../../dataConnection/apiRequests';
import { API_URL } from '@env';

export default function Header({ onSort, name, type = 'with-sort', top = -0.6 }) {
    const statusBarHeight = Platform.OS === 'android' ? StatusBar.currentHeight : 0;
    const navigation = useNavigation();
    const { user, updateUser, logout } = useAuth();
    const [money, setMoney] = useState(0);
    const [imageUri, setImageUri] = useState(null);

    const fetchMoney = async () => {
        console.log("fetch Money");
        console.log(user.money);
        setMoney(user.money);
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
            console.log("User data updated in header");
            console.log({money: data.user.money});
            updateUser({money: data.user.money});
            setMoney(data.user.money);
        } catch (error) {
            console.error('Error updating user data in header:', error);
        }
    };

    const addMoney = async () => {
        try {
            const data = await api.put(`/user/user/${user.id}/add-money`, { sum: 10 });
            // Обновляем данные пользователя после добавления денег
            await checkForUser();
            console.log(data);
        } catch (error) {
            console.error('Error adding money:', error);
        }
    };
    
    const LogoutNav = async () => {
        console.log("logout doing");
        await logout();
        navigation.reset({
            index: 0,
            routes: [{ name: 'SignUp1' }]
        });
    };
    
    const loadImage = async () => {
        try {
            setImageUri('https://dimaf.edu.andarrr.co.uk/api/upload/money.webp');
        } catch (error) {
            console.error('Error loading image:', error);
        }
    };
    
    // Обновляем данные пользователя при фокусе на экране
    useFocusEffect(
        useCallback(() => {
            fetchMoney();
            checkForUser();
            loadImage();
        }, [])
    );
    
    // Обновляем данные пользователя при изменении user.money
    useEffect(() => {
        setMoney(user.money);
    }, [user.money]);

    return (
        <View style={{ marginTop: statusBarHeight * (top) }} className="flex-row items-center justify-between px-4 py-3 bg-theme-accent">
            <Text className="text-xl font-bold text-white">{name}</Text>
            {type === 'with-sort' && (
                <TouchableOpacity onPress={onSort}>
                    <Ionicons name="funnel-outline" size={24} color="white" />
                </TouchableOpacity>
            )}
            {type === 'with-back' && (
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Ionicons name="arrow-back-outline" size={24} color="white" />
                </TouchableOpacity>
            )}
            {type === 'log-out' && (
                <TouchableOpacity onPress={LogoutNav}>
                    {/* <Ionicons name="log-out" size={24} color="white" /> */}
                </TouchableOpacity>
            )}
            {type === 'add-money' && (
                <View className="flex-row items-center">
                    <Text className="text-white">{money}gg</Text>
                    <TouchableOpacity onPress={addMoney} className="">
                        {imageUri && (
                            <Image
                                source={{ uri: imageUri }}
                                style={{ width: 34, height: 34, marginRight: 8 }}
                                resizeMode="contain"
                            />
                        )}
                    </TouchableOpacity>
                </View>
            )}
        </View>
    );
}