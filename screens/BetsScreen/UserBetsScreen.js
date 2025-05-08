import { useAuth } from '../../dataConnection/AuthContext';
import { View, FlatList } from 'react-native';
import React, { useState, useEffect } from 'react';
import { api } from '../../dataConnection/apiRequests';
import Header from '../components/Header';
import { useNavigation } from '@react-navigation/native';
import BottomNav from '../components/BottomNav';
import BetItem from './components/renderBetsItem';
import AdaptiveText from '../components/AdaptiveText';

export default function UserBetsScreen() {
    const { user, token } = useAuth();
    const [bets, setBets] = useState([]);
    const [matches, setMatches] = useState({});
    const navigation = useNavigation();

    useEffect(() => {
        const fetchBetsAndMatches = async () => {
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
                console.error('Error fetching data:', error);
            }
        };

        fetchBetsAndMatches();
    }, []);

    const handleMatchPress = (matchId) => {
        navigation.navigate('MatchDetails', { matchId });
    };

    const renderItem = ({ item }) => (
        <BetItem 
            item={item} 
            matches={matches} 
            onMatchPress={handleMatchPress}
        />
    );

    return (
        <View className="flex-1 pt-4 bg-background">
            <Header title="My Bets"/>
            <FlatList
                data={bets}
                renderItem={renderItem}
                keyExtractor={item => item.id.toString()}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 60 }}
                ListEmptyComponent={
                    <View className="items-center justify-center flex-1 pt-10">
                        <AdaptiveText size='base' className2="text-gray-500">No votes found</AdaptiveText>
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
