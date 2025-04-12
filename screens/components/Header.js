import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Platform, StatusBar } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '../../dataConnection/AuthContext';
import { useEffect, useState, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { api } from '../../dataConnection/apiRequests';

export default function Header({ onSort, name, type = 'with-sort', top = -0.6 }) {
    const statusBarHeight = Platform.OS === 'android' ? StatusBar.currentHeight : 0;
    const navigation = useNavigation();
     const { user, updateUser,logout } = useAuth();
     const [money, setMoney] = useState(0); 

    const fetchMoney = async () => {
        console.log("fetch Money");

        try {
            const data = await api.get('/user/user/' + user.id);
            console.log(data);
            setMoney(data.money); 
            updateUser(data);
        } catch (error) {
            console.error('Ошибка загрузки денег:', error);
        }
        //return 1;
    };

    const addMoney = async () => {
        try {
            const data = await api.put(`/user/user/${user.id}/add-money`, {sum: 10});
            await fetchMoney();
            console.log(data);
        } catch (error) {
            console.error('Ошибка добавления денег:', error);
        }
    };
     const LogoutNav = async () => {
        console.log("logyout doing");
        await logout();
        navigation.reset({
            index: 0,
            routes: [{ name: 'SignUp1' }]
        });
     };

    useFocusEffect(
        useCallback(() => {
            fetchMoney();
        }, [])
    );

    return (
        <View style={{ marginTop: statusBarHeight*(top) }} className="flex-row items-center justify-between px-4 py-3 bg-theme-accent">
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
                <Text className='text-black'>123</Text>

                    <Ionicons name="log-out" size={24} color="black" />
                </TouchableOpacity>
            )}
             {type === 'add-money' && (
                <TouchableOpacity onPress={addMoney} className="flex-row items-center">
                    <Text className="mr-2 text-white">{money}</Text>
                    <Ionicons name="add" size={24} color="white" />
                </TouchableOpacity>
            )}
        </View>
   
    );
}