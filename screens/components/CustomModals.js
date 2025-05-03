import React from 'react';
import { View, Text, TouchableOpacity, Modal } from 'react-native';

const InfoModal = ({ 
    showModal, 
    setShowModal, 
    type = 'success', // success, error, info
    title,
    message,
    details,
    buttonText = 'OK'
}) => {
    const getModalStyles = () => {
        switch (type) {
            case 'error':
                return {
                    button: 'bg-red-500',
                    title: 'text-red-500',
                    container: 'bg-gray-800'
                };
            case 'success':
                return {
                    button: 'bg-blue-500',
                    title: 'text-white',
                    container: 'bg-gray-800'
                };
            default:
                return {
                    button: 'bg-blue-500',
                    title: 'text-white',
                    container: 'bg-gray-800'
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
                    <Text className="text-header">
                        {title}
                    </Text>
                    {message && (
                        <Text className="text-body">
                            {message}
                        </Text>
                    )}
                    {details && (
                        <View className="mb-4">
                            {Object.entries(details).map(([key, value]) => (
                                <Text key={key} className="text-body">
                                    {key}: {value}
                                </Text>
                            ))}
                        </View>
                    )}
                    <TouchableOpacity
                        className={`p-3 ${styles.button} rounded-lg`}
                        onPress={() => setShowModal(false)}
                    >
                        <Text className="text-button">{buttonText}</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    );
};

export default InfoModal; 