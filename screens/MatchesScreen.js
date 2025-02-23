import { useAuth } from '../dataConnection/AuthContext';
import { View, Text } from 'react-native';
import { useState, useEffect } from 'react';
import { api } from '../dataConnection/apiRequests';

export default function MatchesScreen() {
    const { user, token, logout } = useAuth();
    const { get } = api;
    const [matches, setMatches] = useState([]);

    useEffect(() => {
        const fetchMatches = async () => {
            try {
                api.init(token);
                const response = await get('/match/matches');
                setMatches(response);
                console.log(response);
            } catch (error) {
                console.error('Error fetching matches:', error);
            }
        };
        fetchMatches();
    }, []);
    return (
        <View className='items-center justify-center flex-1'>
            <Text>Matches</Text>
            {matches.map((match) => (
                <View className='flex-row items-center justify-center w-full h-1/5' key={match.id}>
                    <Text className='text-2xl bg-primary' >{match.sportType}</Text>
                    <Text className='text-2xl bg-secondary'>{match.time}</Text>
                </View>
            ))}
        </View>
    );
}