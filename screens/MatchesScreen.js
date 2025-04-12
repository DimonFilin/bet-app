import { useAuth } from '../dataConnection/AuthContext';
import { View, Text, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useState, useEffect } from 'react';
import { api } from '../dataConnection/apiRequests';
import { format } from 'date-fns';
import { enUS } from 'date-fns/locale';
import Header from './components/Header';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import BottomNav from './components/BottomNav';
import { Ionicons } from '@expo/vector-icons';


export default function MatchesScreen() {
    const { user, token, logout, isAuthenticated } = useAuth();
    const { get } = api;
    const [matches, setMatches] = useState([]);
    const navigation = useNavigation();
    const [sortOrder, setSortOrder] = useState('asc');
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    
    const fetchMatches = async () => {
        try {
            setIsLoading(true);
            setError(null);
            api.init(token);
            const response = await get('/match/matches');
            setMatches(response.data);
            console.log(response);
        } catch (error) {
            console.error('Error fetching matches:', error);
            setError('Failed to load matches. Please try again.');
            
            if (error.status === 401 || error.status === 403) {
                logout();
                navigation.replace('Login');
            }
        } finally {
            setIsLoading(false);
        }
    };
    
    useEffect(() => {
        if (!isAuthenticated || !token) {
            console.log("User not authenticated, redirecting to login");
            navigation.replace('Login');
            return;
        }

        fetchMatches();
    }, [isAuthenticated, token]);

    const handleSort = () => {
        const sorted = [...matches].sort((a, b) => {
            const dateA = new Date(a.date);
            const dateB = new Date(b.date);
            return sortOrder === 'asc' ? dateA - dateB : dateB - dateA;
        });
        setMatches(sorted);
        setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    };

    const handleMatchPress = (matchId) => {
        navigation.navigate('MatchDetails', { matchId });
    };

    const renderMatchItem = ({ item }) => (
        <TouchableOpacity onPress={() => handleMatchPress(item.id)} >
        <View className="p-4 mx-4 my-2 shadow-md bg-primary rounded-xl">
            <View className="flex-row items-center justify-between mb-2">
                <Text className="text-lg font-bold text-white">
                    {item.sportType}
                </Text>
                <Text className="text-sm text-gray-200">
                    {format(new Date(item.date), 'dd.MM.yyyy', { locale: enUS })}
                </Text>
            </View>

            <View className="flex-row items-center justify-between py-4">
                <View className="items-center flex-1">
                    <Text className="text-lg font-semibold">{item.teamA}</Text>
                </View>
                
                <View className="items-center px-4">
                    <Text className="text-xl font-bold text-gray-800">VS</Text>
                    <Text className="mt-1 text-sm text-gray-200">{item.time}</Text>
                </View>
                
                <View className="items-center flex-1">
                    <Text className="text-lg font-semibold">{item.teamB}</Text>
                </View>
            </View>

            <View className="flex-row items-center justify-between mt-2">
                <Text className={`text-sm ${
                    item.status === 'waiting' ? 'text-yellow-200' : 
                    item.status === 'finished' ? 'text-green-200' :
                    item.status === 'canceled' ? 'text-red-200' :  'text-gray-200'
                }`}>
                    Status: {item.status}
                </Text>
                {item.winner && (
                    <Text className="text-sm text-green-600">
                        Winner: {item.winner}
                    </Text>
                )}
            </View>
        </View>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView className="flex-1 bg-background">
             <Header name="Matches" onSort={handleSort} type="log-out" />
            {isLoading ? (
                <View className="items-center justify-center flex-1">
                    <ActivityIndicator size="large" color="#0000ff" />
                    <Text className="mt-4 text-gray-500">Loading matches...</Text>
                </View>
            ) : error ? (
                <View className="items-center justify-center flex-1 p-4">
                    <Text className="mb-4 text-center text-red-500">{error}</Text>
                    <TouchableOpacity 
                        className="px-4 py-2 rounded-lg bg-primary"
                        onPress={() => {
                            setIsLoading(true);
                            setError(null);
                            fetchMatches();
                        }}
                    >
                        <Text className="text-white">Try Again</Text>
                    </TouchableOpacity>
                </View>
            ) : (
                <FlatList
                    data={matches}
                    renderItem={renderMatchItem}
                    keyExtractor={(item) => item.id.toString()}
                    contentContainerStyle={{ padding: 16 }}
                    ListEmptyComponent={
                        <View className="items-center justify-center flex-1 p-4">
                            <Text className="text-gray-500">No matches found</Text>
                        </View>
                    }
                />
            )}
            <BottomNav />
        </SafeAreaView>
    );
}