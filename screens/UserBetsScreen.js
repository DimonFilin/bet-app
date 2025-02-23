import { useAuth } from '../dataConnection/AuthContext';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import { useState, useEffect } from 'react';
import { api } from '../dataConnection/apiRequests';
import { format } from 'date-fns';
import Header from './components/Header';
import { useNavigation } from '@react-navigation/native';
import BottomNav from './components/BottomNav';

export default function UserBetsScreen() {
    const { user, token } = useAuth();
    const [bets, setBets] = useState([]);
    const [matches, setMatches] = useState({});
    const navigation = useNavigation();

    useEffect(() => {
        const fetchBetsAndMatches = async () => {
            try {
                api.init(token);
                // Получаем ставки пользователя
                const betsResponse = await api.get('/bet/betByUserId/' + user.id);
                setBets(betsResponse);

                // Получаем все матчи и создаем объект для быстрого доступа
                const matchesResponse = await api.get('/match/matches');
                const matchesMap = matchesResponse.reduce((acc, match) => {
                    acc[match.id] = match;
                    return acc;
                }, {});
                setMatches(matchesMap);
            } catch (error) {
                console.error('Error fetching data:', error);
            }
        };

        fetchBetsAndMatches();
    }, []);

    const handleMatchPress = (matchId) => {
        navigation.navigate('MatchDetails', { matchId });
    };

    const getTeamName = (match, teamNumber) => {
        return teamNumber === 1 ? match.teamA : match.teamB;
    };

    const renderBetItem = ({ item }) => {
        const match = matches[item.matchId];
        
        if (!match) return null;

        return (
            <TouchableOpacity onPress={() => handleMatchPress(match.id)}>
                <View className="p-4 mx-4 my-2 shadow-md bg-primary rounded-xl">
                    <View className="flex-row items-center justify-between mb-2">
                        <Text className="text-lg font-bold text-white">
                            {match.sportType}
                        </Text>
                        <Text className="text-sm text-gray-200">
                            {format(new Date(match.date), 'dd.MM.yyyy')}
                        </Text>
                    </View>

                    <View className="flex-row items-center justify-between py-4">
                        <View className="items-center flex-1">
                            <Text className={`text-lg font-semibold ${
                                item.team === 1 ? 'text-white' : 'text-blue-300'
                            }`}>
                                {match.teamA}
                            </Text>
                        </View>
                        
                        <View className="items-center px-4">
                            <Text className="text-xl font-bold text-gray-800">VS</Text>
                            <Text className="mt-1 text-sm text-gray-200">{match.time}</Text>
                        </View>
                        
                        <View className="items-center flex-1">
                            <Text className={`text-lg font-semibold ${
                                item.team === 2 ? 'text-white' : 'text-blue-300'
                            }`}>
                                {match.teamB}
                            </Text>
                        </View>
                    </View>

                    <View className="flex-row items-center justify-between mt-2">
                        <Text className={`text-sm ${
                            match.status === 'waiting' ? 'text-yellow-200' : 
                            match.status === 'finished' ? 'text-green-200' :
                            match.status === 'canceled' ? 'text-red-200' : 'text-gray-200'
                        }`}>
                            Status: {match.status}
                        </Text>
                        <View className="flex-row items-center">
                            <Text className="mr-2 text-sm text-gray-200">
                                Bet: ${item.sum}
                            </Text>
                            <Text className="text-sm text-blue-100">
                                on {getTeamName(match, item.team)}
                            </Text>
                        </View>
                    </View>

                    {match.status === 'finished' && (
                        <View className="pt-2 mt-2 border-t border-gray-700">
                            <Text className={`text-sm ${
                                match.winner === getTeamName(match, item.team)
                                    ? 'text-green-300'
                                    : 'text-red-300'
                            }`}>
                                {match.winner === getTeamName(match, item.team)
                                    ? `Won: $${item.sum * 2}`
                                    : 'Lost bet'}
                            </Text>
                        </View>
                    )}
                </View>
            </TouchableOpacity>
        );
    };

    return (
        <View className="flex-1 pt-4 bg-background">
            <Header name="My Bets" type="default" />
            <FlatList
                data={bets}
                renderItem={renderBetItem}
                keyExtractor={item => item.id.toString()}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 60 }}
                ListEmptyComponent={
                    <View className="items-center justify-center flex-1 pt-10">
                        <Text className="text-gray-500">No bets found</Text>
                    </View>
                }
                refreshing={false}
                onRefresh={async () => {
                    try {
                        api.init(token);
                        const betsResponse = await api.get('/bet/betByUserId/' + user.id);
                        setBets(betsResponse);
                        
                        const matchesResponse = await api.get('/match/matches');
                        const matchesMap = matchesResponse.reduce((acc, match) => {
                            acc[match.id] = match;
                            return acc;
                        }, {});
                        setMatches(matchesMap);
                    } catch (error) {
                        console.error('Error refreshing data:', error);
                    }
                }}
            />
            <BottomNav currentRoute="Bets" />
        </View>
    );
}