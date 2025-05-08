import React from 'react';
import { View, ActivityIndicator, Modal } from 'react-native';
import AdaptiveText from './AdaptiveText';
import PropTypes from 'prop-types';

export const LoadingOverlay = ({ visible }) => {
    if (!visible) return null;

    return (
        <Modal
            transparent={true}
            visible={visible}
            animationType="fade"
        >
            <View className="items-center justify-center flex-1 bg-black/50">
                <View className="items-center p-6 rounded-lg">
                    <ActivityIndicator size="large" color="white" />
                    <AdaptiveText size="lg" className2="mt-4 text-theme-primary">Loading...</AdaptiveText>
                </View>
            </View>
        </Modal>
    );
}; 

LoadingOverlay.propTypes = {
    visible: PropTypes.bool.isRequired,
};

LoadingOverlay.defaultProps = {
    visible: false
};
