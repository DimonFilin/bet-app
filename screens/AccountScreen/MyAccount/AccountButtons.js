import React from 'react';
import { View } from 'react-native';
import BlueButton from '../../components/BlueButton';
import { useNavigation } from '@react-navigation/native';
import AdaptiveText from '../../components/AdaptiveText';
import PropTypes from 'prop-types';

const AccountButtons = () => {
    const navigation = useNavigation();
    const buttons = [
        {
            icon: require('../../../assets/icons/settings.png'),
            text: 'Settings',
            onPress: () => {
                navigation.push('InProgress');
            },
        },
        {
            icon: require('../../../assets/icons/edit.png'),
            text: 'Edit profile',
            onPress: () => {
                navigation.push('EditAccount');
            },
        },
        {
            icon: require('../../../assets/icons/link.png'),
            text: 'Link other accounts',
            onPress: () => {
                navigation.push('InProgress');
            },
        },
    ];

    return (
        <View className="space-y-2">
            {buttons.map((button, index) => (
                <BlueButton
                    key={index}
                    icon={button.icon}
                    text={button.text}
                    onPress={button.onPress}
                    classname="bg-theme-secondary border-theme-secondary w-[80%]"
                >
                    <AdaptiveText size="base" className2="text-theme-primary">
                        {button.text}
                    </AdaptiveText>
                </BlueButton>
            ))}
        </View>
    );
};

AccountButtons.propTypes = {
    buttons: PropTypes.array.isRequired,
};

AccountButtons.defaultProps = {
    buttons: [],
};

export default AccountButtons;
