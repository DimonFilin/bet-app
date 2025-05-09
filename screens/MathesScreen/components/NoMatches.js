import { View, Image, Dimensions } from 'react-native';
import AdaptiveText from '../../components/AdaptiveText';
import React from 'react';

export default function NoMatches() {
    const { width: screenWidth } = Dimensions.get('window');

    return (
        <View className="items-center justify-center flex-1 h-fit mt-[30%] 2xs:mt-[35%] xs:mt-[50%]">
            <Image
                source={require('../../../assets/icons/swords.png')}
                className="mb-2 opacity-50"
                style={{
                    width: screenWidth * 0.175,
                    height: screenWidth * 0.175,
                }}
            />
            <AdaptiveText size="2xl" className2="text-center text-gray-500">
                There are no matches for this game
            </AdaptiveText>
        </View>
    );
}
