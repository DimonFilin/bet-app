import React from 'react';
import { TouchableOpacity, Image, Dimensions, View } from 'react-native';
import AdaptiveText from './AdaptiveText';
import PropTypes from 'prop-types';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

const BlueButton = ({ icon = null, text, onPress, classname = '' }) => {
    return (
        <View className="flex items-center justify-center w-full">
            <TouchableOpacity
                onPress={onPress}
                className={`flex flex-row items-center justify-center  bg-theme-secondary rounded-full my-2  ${classname}`}
                style={{
                    padding: screenHeight * 0.018,
                }}
            >
                {icon && (
                    <Image
                        source={icon}
                        className="mr-2"
                        style={{
                            width: screenWidth * 0.04,
                            height: screenWidth * 0.04,
                            marginRight: screenWidth * 0.019,
                        }}
                    />
                )}
                <AdaptiveText size="base" className2="text-theme-primary">
                    {text}
                </AdaptiveText>
            </TouchableOpacity>
        </View>
    );
};

BlueButton.propTypes = {
    icon: PropTypes.string,
    text: PropTypes.string.isRequired,
    onPress: PropTypes.func.isRequired,
    classname: PropTypes.string,
};

export default BlueButton;
