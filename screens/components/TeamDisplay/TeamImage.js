import React from 'react';
import { View, Image } from 'react-native';
import PropTypes from 'prop-types';

const TeamImage = ({ 
    imageUrl, 
    isDefaultImage = false, 
    isRight, 
    width,
}) => {
    const imageSource = typeof imageUrl === 'string' ? { uri: imageUrl } : imageUrl;

    if (isDefaultImage) {
        return (
            <Image
                source={imageSource}
                className={`${isRight ? 'mr-1' : 'ml-2'}`}
                style={{
                    width: width,
                    height: width,
                }}
                resizeMode="contain"
            />
        );
    }

    return (
        <View className={`p-2 overflow-hidden rounded-full bg-theme-subtle ${isRight ? 'mr-0' : 'ml-1'}`}>
            <Image
                source={imageSource}
                style={{
                    width: width,
                    height: width,
                }}
                resizeMode="contain"
            />
        </View>
    );
};

TeamImage.propTypes = {
    imageUrl: PropTypes.oneOfType([
        PropTypes.string,
        PropTypes.number
    ]).isRequired,
    isDefaultImage: PropTypes.bool,
    isRight: PropTypes.bool.isRequired,
    width: PropTypes.number.isRequired
};

export default TeamImage; 