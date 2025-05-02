import React from 'react';
import { View, Image } from 'react-native';
const TeamImage = ({
    imageUrl,
    isDefaultImage,
    isRight,
    width,
    height
}) => {
    if (isDefaultImage) {
        return (
            <Image
                source={typeof imageUrl === 'string' ? { uri: imageUrl } : imageUrl}
                className={`${isRight ? 'mr-1' : 'ml-2'}`}
                style={{
                    width: width,
                    height: height,
                }}
                resizeMode="contain"
            />
        );
    }

    return (
        <View className={`p-2 overflow-hidden rounded-full bg-theme-subtle ${isRight ? 'mr-0' : 'ml-1'}`}>
            <Image
                source={{ uri: imageUrl }}
                style={{
                    width: width,
                    height: height,
                }}
                resizeMode="contain"
            />
        </View>
    );
};

export default TeamImage; 