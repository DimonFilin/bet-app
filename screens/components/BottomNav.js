import { View, TouchableOpacity, Dimensions, Image } from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native';
import { tabs } from './const';
import AdaptiveText from './AdaptiveText';
import PropTypes from 'prop-types';

export default function BottomNav({ currentRoute = 'Matches' }) {
    const { width: screenWidth, height: screenHeight } = Dimensions.get('window');
    const navigation = useNavigation();

    const handleTabPress = tab => {
        navigation.replace(tab.route);
    };

    return (
        <View className="bottom-0 w-full">
            <View
                className="flex-row items-center justify-around border-t bg-theme-accent"
                style={{ height: screenHeight * 0.092 }}
            >
                {tabs.map(tab => (
                    <TouchableOpacity
                        key={tab.name}
                        onPress={() => handleTabPress(tab)}
                        className="items-center justify-center w-[25%]"
                    >
                        <View
                            style={{ opacity: currentRoute === tab.route ? 1 : 0.5 }}
                            className="items-center"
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
                            <AdaptiveText className2="mt-1 text-theme-subtle" size="sm">
                                {tab.name}
                            </AdaptiveText>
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
