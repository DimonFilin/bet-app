import React from 'react';
import { View, TouchableOpacity, Modal } from 'react-native';
import AdaptiveText from './AdaptiveText';
import PropTypes from 'prop-types';

const InfoModal = ({
    showModal,
    setShowModal,
    type = 'success', // success, error, info
    title,
    message,
    details,
    buttonText = 'OK',
}) => {
    const getModalStyles = () => {
        switch (type) {
            case 'error':
                return {
                    button: 'bg-red-500',
                    title: 'text-red-500',
                    container: 'bg-gray-800',
                };
            case 'success':
                return {
                    button: 'bg-blue-500',
                    title: 'text-white',
                    container: 'bg-gray-800',
                };
            default:
                return {
                    button: 'bg-blue-500',
                    title: 'text-white',
                    container: 'bg-gray-800',
                };
        }
    };

    const styles = getModalStyles();

    return (
        <Modal
            animationType="slide"
            transparent={true}
            visible={showModal}
            onRequestClose={() => setShowModal(false)}
        >
            <View className="items-center justify-center flex-1 bg-black bg-opacity-50">
                <View className={`w-4/5 p-6 ${styles.container} rounded-lg`}>
                    <AdaptiveText size="xl" className2={`mb-4 text-center ${styles.title}`}>
                        {title}
                    </AdaptiveText>
                    {message && (
                        <AdaptiveText size="base" className2="mb-4 text-center text-theme-primary">
                            {message}
                        </AdaptiveText>
                    )}
                    {details && (
                        <View className="mb-4">
                            {Object.entries(details).map(([key, value]) => (
                                <AdaptiveText
                                    key={key}
                                    size="base"
                                    className2="text-center text-theme-primary"
                                >
                                    {key}: {value}
                                </AdaptiveText>
                            ))}
                        </View>
                    )}
                    <TouchableOpacity
                        className={`p-3 ${styles.button} rounded-lg`}
                        onPress={() => setShowModal(false)}
                    >
                        <AdaptiveText size="base" className2="text-center text-theme-primary">
                            {buttonText}
                        </AdaptiveText>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    );
};

InfoModal.propTypes = {
    showModal: PropTypes.bool.isRequired,
    setShowModal: PropTypes.func.isRequired,
    type: PropTypes.oneOf(['success', 'error', 'info']),
    title: PropTypes.string.isRequired,
    message: PropTypes.string.isRequired,
    details: PropTypes.object.isRequired,
    buttonText: PropTypes.string,
};

InfoModal.defaultProps = {
    type: 'success',
    buttonText: 'OK',
};

export default InfoModal;
