import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Platform, StatusBar } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function Header({ onSort, name, type = 'with-sort', top = -0.6 }) {
    const statusBarHeight = Platform.OS === 'android' ? StatusBar.currentHeight : 0;
    const navigation = useNavigation();
    return (
        <View style={{ marginTop: statusBarHeight*(top) }} className="flex-row items-center justify-between px-4 py-3 bg-secondary">
            <Text className="text-xl font-bold text-white">{name}</Text>
            {type === 'with-sort' && (
                <TouchableOpacity onPress={onSort}>
                    <Ionicons name="sort-outline" size={24} color="white" />
                </TouchableOpacity>
            )}
            {type === 'with-back' && (
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Ionicons name="arrow-back-outline" size={24} color="white" />
                </TouchableOpacity>
            )}
             {type === 'log-out' && (
                <TouchableOpacity onPress={() => navigation.reset({
                    index: 0,
                    routes: [{ name: 'Login' }]
                })}>
                    <Ionicons name="log-out" size={24} color="white" />
                </TouchableOpacity>
            )}
            //Add money
        </View>
   
    );
}