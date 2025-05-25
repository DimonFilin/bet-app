import { View, TouchableOpacity, Dimensions, Image, Text } from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native';
import { tabs } from './BottomTabsConst';
import PropTypes from 'prop-types';

export default function BottomNav({ currentRoute = 'Matches' }) {
    const { width: screenWidth, height: screenHeight } = Dimensions.get('window');
    const navigation = useNavigation();

    const handleTabPress = tab => {
        navigation.replace(tab.route);
    };
    return (
        <View className="bottom-0 w-full bg-theme-accent">
            <View
                className="flex-row items-center justify-around mb-2 border-t"
                style={{ height: screenHeight * 0.092 }}
            >
                {tabs.map(tab => (
                    <TouchableOpacity
                        key={tab.name}
                        onPress={() => handleTabPress(tab)}
                        className="items-center justify-center w-[25%]"
                        style={{ height: screenHeight * 0.092 }}
                    >
                        <View
                            style={{ opacity: currentRoute === tab.route ? 1 : 0.5 }}
                            className="items-center "
                        >
                            <Image
                                source={tab.icon}
                                style={{
                                    width: screenWidth * 0.078,
                                    height: screenHeight * 0.033,
                                    tintColor: '#F3F4F6',
                                }}
                                resizeMode="contain"
                            />
                            <Text className="mt-1 text-[10px] sm:text-sm md:text-md text-white">
                                {tab.name}
                            </Text>
                        </View>
                    </TouchableOpacity>
                ))}
            </View>
        </View>
    );
}

BottomNav.propTypes = {
    currentRoute: PropTypes.string.isRequired,
};
