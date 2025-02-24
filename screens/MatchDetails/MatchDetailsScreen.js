import React, { useState, useEffect } from 'react';
import { View, ScrollView } from 'react-native';
import { Text, Button, TextInput } from 'react-native-paper';
import { useAuth } from '../../dataConnection/AuthContext';
import { api } from '../../dataConnection/apiRequests';
import Header from '../components/Header';
import { PaperProvider } from 'react-native-paper';
import { handleBet } from './hadnleBet';
import MatchInfo from './MatchInfo';
import RadioButtons from './RadioButtons';
import CustomModal from './CustomModal';


export default function MatchDetailsScreen({ route }) {
    const { matchId } = route.params;
    const { user, token, updateUser } = useAuth();
    const [match, setMatch] = useState(null);
    const [betAmount, setBetAmount] = useState('');
    const [error, setError] = useState('');
    const [selectedTeam, setSelectedTeam] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [successBet, setSuccessBet] = useState(null);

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
                <Header name="Match Details" type="with-back" top={0.} />{/* top={-0.1} */}
                <View className="p-4">
                    <MatchInfo match={match} />
                    <View className="p-4 bg-white rounded-xl">
                        <Text className="mb-2 text-lg font-semibold">
                            Place your bet
                        </Text>
                        <Text className="mb-4 text-gray-500">
                            Available balance: ${user.money}
                        </Text>
                        <RadioButtons selectedTeam={selectedTeam} setSelectedTeam={setSelectedTeam} setError={setError} match={match} />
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
                            onPress={() => handleBet( betAmount, 
                                selectedTeam, 
                                user, 
                                token, 
                                matchId, 
                                updateUser, 
                                setError, 
                                setSuccessBet, 
                                setShowModal,
                                match )}
                            disabled={match.status !== 'waiting'}
                            className={`mb-2 ${match.status !== 'waiting' ? 'bg-gray-400' : 'bg-primary'}`}
                        >
                            Place Bet
                        </Button>
                    </View>
                </View>
            </ScrollView>
            {showModal && (
            <CustomModal 
                showModal={showModal} 
                setShowModal={setShowModal} 
                successBet={successBet} 
            />
        )}
        </PaperProvider>
    );
}