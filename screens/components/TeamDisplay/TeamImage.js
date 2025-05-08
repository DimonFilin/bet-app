import React from 'react';
import { View, Image } from 'react-native';
import PropTypes from 'prop-types';

const TeamImage = ({ 
    imageUrl, 
    isDefaultImage, 
    isRight, 
    width,
}) => {
    if (isDefaultImage) {
        return (
            <Image
                source={typeof imageUrl === 'string' ? { uri: imageUrl } : imageUrl}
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
                source={{ uri: imageUrl }}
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
        PropTypes.object
    ]).isRequired,
    isDefaultImage: PropTypes.bool,
    isRight: PropTypes.bool,
    width: PropTypes.number.isRequired
};

TeamImage.defaultProps = {
    isDefaultImage: false,
    isRight: false
};

export default TeamImage; 