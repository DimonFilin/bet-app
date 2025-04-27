import React from 'react';
import { View, Image } from 'react-native';
import defaultTeamImage from '../../../assets/icons/game.png';

const TeamImage = ({ 
    imageUrl, 
    isDefaultImage, 
    isRight, 
    imageSize = 'h-[30px] w-[30px]' 
}) => {
    if (isDefaultImage) {
        return (
            <Image
                source={typeof imageUrl === 'string' ? { uri: imageUrl } : imageUrl}
                className={`${imageSize} ${isRight ? 'mr-1' : 'ml-2'}`}
                resizeMode="contain"
            />
        );
    }

    return (
        <View className={`p-2 overflow-hidden rounded-full bg-theme-subtle ${isRight ? 'mr-0' : 'ml-1'}`}>
            <Image
                source={{ uri: imageUrl }}
                className={imageSize}
                resizeMode="contain"
            />
        </View>
    );
};

export default TeamImage; 