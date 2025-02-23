import React, { useState, useEffect } from 'react';
import { View, ScrollView, Modal } from 'react-native';
import { Text, Button, TextInput } from 'react-native-paper';
import { useAuth } from '../../dataConnection/AuthContext';
import { api } from '../../dataConnection/apiRequests';
import { format } from 'date-fns';
import Header from '../components/Header';
import { PaperProvider } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { RadioButton } from 'react-native-paper';
import { TouchableOpacity } from 'react-native';

export default function MatchDetailsScreen({ route }) {
    const { matchId } = route.params;
    const { user, token, updateUser } = useAuth();
    const [match, setMatch] = useState(null);
    const [betAmount, setBetAmount] = useState('');
    const [error, setError] = useState('');
    const [selectedTeam, setSelectedTeam] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [successBet, setSuccessBet] = useState(null);
    const navigation = useNavigation();

    useEffect(() => {
        const fetchMatchDetails = async () => {
            try {
                api.init(token);
                const response = await api.get(`/match/match/${matchId}`);
                setMatch(response);
            } catch (error) {
                console.error('Error fetching match details:', error);
            }
        };
        fetchMatchDetails();
    }, [matchId]);

    const handleBet = async () => {
        const amount = parseFloat(betAmount);
        if (isNaN(amount) || amount <= 0) {
            setError('Please enter a valid amount');
            return;
        }
        if (amount > user.money) {
            setError('Not enough money');
            return;
        }
        if (!selectedTeam) {
            setError('Please select a team');
            return;
        }

        try {
            api.init(token);
            const response = await api.post(`/bet/createbet`, {
                team: selectedTeam,
                userId: user.id,
                matchId: matchId,
                sum: amount
            });

            updateUser({ money: user.money - amount });
            setSuccessBet({
                amount: amount,
                team: selectedTeam === 1 ? match.teamA : match.teamB
            });
            setShowModal(true);
        } catch (error) {
            setError('Failed to place bet');
        }
    };

    if (!match) {
        return (
            <View className="items-center justify-center flex-1">
                <Text>Loading...</Text>
            </View>
        );
    }

    return (
        <PaperProvider>
            <ScrollView className="flex-1 bg-background">
                <Header name="Match Details" type="with-back" top={1} />{/* top={-0.1} */}
                <View className="p-4">
                    {/* Основная информация о матче */}
                    <View className="p-4 mb-4 bg-secondary rounded-xl">
                        <Text className="mb-2 text-2xl font-bold text-center">
                            {match.sportType}
                        </Text>
                        <Text className="mb-4 text-center text-gray-200">
                            {format(new Date(match.date), 'dd.MM.yyyy')} at {match.time}
                        </Text>

                        <View className="flex-row items-center justify-between py-4">
                            <View className="items-center flex-1">
                                <Text className="text-xl font-semibold">{match.teamA}</Text>
                            </View>
                            <Text className="px-4 text-2xl font-bold">VS</Text>
                            <View className="items-center flex-1">
                                <Text className="text-xl font-semibold">{match.teamB}</Text>
                            </View>
                        </View>

                        <Text className={`mb-2 text-center text-sm ${match.status === 'waiting' ? 'text-yellow-200' :
                            match.status === 'finished' ? 'text-green-200' :
                                match.status === 'canceled' ? 'text-red-200' : 'text-gray-200'
                            }`}>
                            Status: {match.status}
                        </Text>
                    </View>

                    {/* Секция для ставок */}
                    <View className="p-4 bg-white rounded-xl">
                        <Text className="mb-2 text-lg font-semibold">
                            Place your bet
                        </Text>
                        <Text className="mb-4 text-gray-500">
                            Available balance: ${user.money}
                        </Text>


                        {/* Выбор команды */}
                        <View className="mb-4">
                            <Text className="mb-2 text-gray-700">Select team:</Text>
                            <RadioButton.Group
                                onValueChange={value => {
                                    setSelectedTeam(value);
                                    setError('');
                                }}
                                value={selectedTeam}
                            >
                                <TouchableOpacity
                                    onPress={() => setSelectedTeam(1)}
                                    className="mb-2"
                                >
                                    <View className="flex-row items-center p-3 bg-gray-100 rounded-lg">
                                        <RadioButton.Android
                                         color={selectedTeam === 1 ? '#60A5FA' : '#9CA3AF'}
                                            value={1}
                                            status={selectedTeam === 1 ? 'checked' : 'unchecked'}
                                        />
                                        <Text className={`ml-2 ${selectedTeam === 1 ? 'text-primary' : 'text-gray-800'}`}>{match.teamA}</Text>
                                    </View>
                                </TouchableOpacity>

                                <TouchableOpacity
                                    onPress={() => setSelectedTeam(2)}
                                    className="mb-2"
                                >
                                    <View className="flex-row items-center p-3 bg-gray-100 rounded-lg">
                                        <RadioButton.Android
                                             color={selectedTeam === 2 ? '#60A5FA' : '#9CA3AF'}
                                            value={2}
                                            status={selectedTeam === 2 ? 'checked' : 'unchecked'}
                                        />
                                        <Text className={`ml-2 ${selectedTeam === 2 ? 'text-primary' : 'text-gray-800'}`}>{match.teamB}</Text>
                                    </View>
                                </TouchableOpacity>
                            </RadioButton.Group>
                        </View>

                        <TextInput
                            label="Bet Amount"
                            value={betAmount}
                            onChangeText={(text) => {
                                setBetAmount(text);
                                setError('');
                            }}
                            keyboardType="numeric"
                            mode="outlined"
                            className="mb-2"
                        />

                        {error ? (
                            <Text className="mb-2 text-red-500">{error}</Text>
                        ) : null}

                        <Button
                            mode="contained"
                            onPress={handleBet}
                            disabled={match.status !== 'waiting'}
                            className={`mb-2 ${match.status !== 'waiting' ? 'bg-gray-400' : 'bg-primary'}`}
                        >
                            Place Bet
                        </Button>
                    </View>
                </View>
            </ScrollView>
            <Modal
                animationType="fade"
                transparent={true}
                visible={showModal}
                onRequestClose={() => setShowModal(false)}
            >
                <View className="items-center justify-center flex-1 bg-black/50">
                    <View className="bg-white rounded-xl p-6 m-4 w-[80%] items-center">
                        <View className="p-4 mb-4 bg-green-100 rounded-full">
                            <Text className="text-xl text-green-600">✓</Text>
                        </View>
                        
                        <Text className="mb-2 text-xl font-bold text-center">
                            Bet Placed Successfully!
                        </Text>
                        
                        <Text className="mb-4 text-center text-gray-600">
                            You bet ${successBet?.amount} on {successBet?.team}
                        </Text>
                        
                        <View className="flex-row gap-2">
                            <Button
                                mode="contained"
                                onPress={() => {
                                    setShowModal(false);
                                    navigation.replace('Bets');
                                }}
                                className="bg-primary"
                            >
                                View My Bets
                            </Button>
                            
                            <Button
                                mode="outlined"
                                onPress={() => setShowModal(false)}
                                className="border-primary"
                            >
                                Close
                            </Button>
                        </View>
                    </View>
                </View>
            </Modal>
        </PaperProvider>
    );
}