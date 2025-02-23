import { View, Text, TouchableOpacity, Dimensions } from 'react-native';
import { useState, useEffect } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';


export default function BottomNav({ currentRoute }) {
    const [selectedTab, setSelectedTab] = useState('Matches');
    const screenWidth = Dimensions.get('window').width;
    const navigation = useNavigation();
    useEffect(() => {
        if (currentRoute) {
            setSelectedTab(currentRoute);
        }
    }, [currentRoute]);
    const tabs = [
        {
            name: 'Matches',
            icon: 'football',
            route: 'Matches',
        },
        {
            name: 'Bets',
            icon: 'cash',
            route: 'Bets',
        }
    ];

    const handleTabPress = (tab) => {
        setSelectedTab(tab.name);
        console.log(tab.name);
        console.log(tab.route);
        navigation.replace(tab.route);
    };

    return (
        <View className="absolute bottom-0 w-full">
        <View className="flex-row items-center justify-around h-16 border-t border-gray-700 bg-secondary">
            {tabs.map((tab) => (
                <TouchableOpacity
                    key={tab.name}
                    onPress={() => handleTabPress(tab)}
                    className="items-center justify-center flex-1"
                >
                    <Ionicons
                        name={selectedTab === tab.name ? tab.icon : `${tab.icon}-outline`}
                        size={24}
                        color={selectedTab === tab.name ? '#d1d5db' : '#F3F4F6'}
                    />
                    <Text
                        className={`text-xs mt-1 ${
                            selectedTab === tab.name 
                                ? 'text-gray-300' 
                                : 'text-gray-100'
                        }`}
                    >
                        {tab.name}
                    </Text>
                </TouchableOpacity>
            ))}
        </View>
    </View>
    );
}