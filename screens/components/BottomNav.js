import { View, Text, TouchableOpacity, Dimensions, Image } from 'react-native';
import { useState, useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import swordsImage from '../../assets/games/swords.png';
import votesImage from '../../assets/games/votes.png';
import leadersImage from '../../assets/games/leaders.png';
import myaccountImage from '../../assets/games/myaccount.png';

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
            name: 'Play',
            icon: swordsImage,
            route: 'Matches',
        },
        {
            name: 'My votes',
            icon: votesImage,
            route: 'Bets',
        },
        {
            name: 'Leaderboard',
            icon: leadersImage,
            route: 'Bets',
        },
        {
            name: 'My account',
            icon: myaccountImage,
            route: 'Bets',
        }
    ];

    const handleTabPress = (tab) => {
        setSelectedTab(tab.name);
        console.log(tab.name);
        console.log(tab.route);
        navigation.replace(tab.route);
    };
    console.log(selectedTab);
    
    return (
        <View className="absolute bottom-0 w-full">
            <View className="flex-row items-center justify-around h-16 border-t bg-theme-accent">
                {tabs.map((tab) => (
                    <TouchableOpacity
                        key={tab.name}
                        onPress={() => handleTabPress(tab)}
                        className="items-center justify-center w-1/4"
                    >
                        <View style={{ opacity: selectedTab === tab.route ? 1 : 0.5 }} className="items-center">
                            <Image
                                source={tab.icon}
                                style={{
                                    width: 24,
                                    height: 24,
                                    tintColor: '#F3F4F6'
                                }}
                                resizeMode="contain"
                            />
                            <Text className="mt-1 text-xs text-gray-100">
                                {tab.name}
                            </Text>
                        </View>
                    </TouchableOpacity>
                ))}


            </View>
        </View>
    );
}