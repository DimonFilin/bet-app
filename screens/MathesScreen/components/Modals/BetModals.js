import React from 'react';
import { View, Text, TouchableOpacity, Modal } from 'react-native';

const BetModals = ({ 
    showModal, 
    setShowModal, 
    showErrorModal, 
    setShowErrorModal, 
    successBet, 
    errorMessage 
}) => {
    return (
        <>
            <Modal
                animationType="slide"
                transparent={true}
                visible={showModal}
                onRequestClose={() => setShowModal(false)}
            >
                <View className="items-center justify-center flex-1 bg-black bg-opacity-50">
                    <View className="w-4/5 p-6 bg-gray-800 rounded-lg">
                        <Text className="mb-4 text-xl text-center text-white">Bet successful!</Text>
                        {successBet && (
                            <View className="mb-4">
                                <Text className="text-center text-white">Team: {successBet.team}</Text>
                                <Text className="text-center text-white">Summ: {successBet.amount}</Text>
                            </View>
                        )}
                        <TouchableOpacity
                            className="p-3 bg-blue-500 rounded-lg"
                            onPress={() => setShowModal(false)}
                        >
                            <Text className="text-center text-white">OK</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        
            <Modal
                animationType="slide"
                transparent={true}
                visible={showErrorModal}
                onRequestClose={() => setShowErrorModal(false)}
            >
                <View className="items-center justify-center flex-1 bg-black bg-opacity-50">
                    <View className="w-4/5 p-6 bg-gray-800 rounded-lg">
                        <Text className="mb-4 text-xl text-center text-red-500">Error</Text>
                        <Text className="mb-4 text-center text-white">{errorMessage}</Text>
                        <TouchableOpacity
                            className="p-3 bg-red-500 rounded-lg"
                            onPress={() => setShowErrorModal(false)}
                        >
                            <Text className="text-center text-white">OK</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </>
    );
};

export default BetModals; 