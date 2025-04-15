import { useAuth } from '../../dataConnection/AuthContext';
import { View, Text, FlatList, TouchableOpacity, ActivityIndicator, Image, ScrollView, RefreshControl } from 'react-native';
import { useState, useEffect, useRef, useCallback } from 'react';
import { api } from '../../dataConnection/apiRequests';
import Header from '../components/Header';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import BottomNav from '../components/BottomNav';
import { Ionicons } from '@expo/vector-icons';
import { API_URL, PANDASCORE_TOKEN } from '@env';
import MatchPlace from './MatchPlace';
import { format, addDays, startOfWeek, endOfWeek } from 'date-fns';
import React from 'react';

// Карта соответствия игр и их изображений
const gameImages = {
    'default': 'https://dimaf.edu.andarrr.co.uk/api/upload/default.webp',
};

// Компонент для отображения игры
const GameItem = React.memo(({ item, isSelected, onSelect, gameImagesCache, setGameImagesCache }) => {
    const [imageSource, setImageSource] = useState(gameImages.default);

    const getGameImage = async (slug) => {
        if (gameImagesCache[slug]) {
            return gameImagesCache[slug];
        }

        try {
            const imageUrl = `https://dimaf.edu.andarrr.co.uk/api/upload/${slug}.webp`;
            const response = await fetch(imageUrl);
            
            if (response.ok) {
                setGameImagesCache(prev => ({
                    ...prev,
                    [slug]: imageUrl
                }));
                return imageUrl;
            } else {
                console.log(`Не удалось загрузить изображение для ${slug}`);
                return gameImages.default;
            }
        } catch (error) {
            console.error(`Ошибка при загрузке изображения для ${slug}:`, error);
            return gameImages.default;
        }
    };

    useEffect(() => {
        getGameImage(item.slug).then(url => {
            setImageSource(url);
        });
    }, [item.slug]);

    return (
        <TouchableOpacity
            onPress={() => onSelect(item)}
            className={`items-center mx-2 p-2 ${isSelected ? 'bg-primary' : 'bg-gray-800'} flex-row`}
        >
            <Image
                source={{ uri: imageSource }}
                className="w-10 h-10 mr-2 "
                resizeMode="contain"
            />
            <Text className="text-xs text-center text-white" numberOfLines={1}>
                {item.name}
            </Text>
        </TouchableOpacity>
    );
});

export default function MatchesScreen() {
    const { user, token, logout, isAuthenticated } = useAuth();
    const { get } = api;
    const [matches, setMatches] = useState([]);
    const [games, setGames] = useState([]);
    const [selectedGame, setSelectedGame] = useState(null);
    const navigation = useNavigation();
    const [sortOrder, setSortOrder] = useState('desc');
    const [isLoading, setIsLoading] = useState(true);
    const [isRefreshing, setIsRefreshing] = useState(false);
    const [error, setError] = useState(null);
    const [userBets, setUserBets] = useState([]);
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);
    const [isLoadingMore, setIsLoadingMore] = useState(false);
    const flatListRef = useRef(null);
    const refreshIntervalRef = useRef(null);
    const [selectedPeriod, setSelectedPeriod] = useState('today');
    const [gameImagesCache, setGameImagesCache] = useState({});

    // Получение списка игр из PandaScore API
    const fetchGames = async () => {
        try {
            console.log('Fetching games from PandaScore API');
            const response = await fetch('https://api.pandascore.co/videogames', {
                headers: {
                    'Authorization': `Bearer ${PANDASCORE_TOKEN}`
                }
            });

            if (!response.ok) {
                throw new Error('Failed to fetch games');
            }

            const data = await response.json();
            console.log(`Fetched ${data.length} games from PandaScore API`);
            setGames(data);

            // Устанавливаем первую игру как выбранную по умолчанию
            if (data.length > 0 && !selectedGame) {
                setSelectedGame(data[0]);
            }
        } catch (error) {
            console.error('Error fetching games:', error);
        }
    };

    // Получение ставок пользователя
    const fetchUserBets = async () => {
        if (!user || !user.id) return;

        try {
            console.log(`Fetching bets for user ${user.id}`);
            api.init(token);
            console.log(token);
            
            const response = await get(`/bet/betByUserId/${user.id}`);
            console.log(response);

            //console.log(`Fetched ${response.data.length} bets for user`);
            setUserBets(response.data ?? []);
        } catch (error) {
            console.error('Error fetching user bets:', error);
        }
    };

    const getDateRange = (period) => {
        const today = new Date();
        const tomorrow = addDays(today, 1);
        const aftertomorrow = addDays(today, 2);

        switch (period) {
            case 'today':
                return {
                    from: format(today, 'yyyy-MM-dd'),
                    to: format(tomorrow, 'yyyy-MM-dd')
                };
            case 'tomorrow':

                return {
                    from: format(tomorrow, 'yyyy-MM-dd'),
                    to: format(aftertomorrow, 'yyyy-MM-dd')
                };
            case 'week':
                return {
                    from: format(startOfWeek(today), 'yyyy-MM-dd'),
                    to: format(endOfWeek(today), 'yyyy-MM-dd')
                };
            default:
                return {
                    from: format(yesterday, 'yyyy-MM-dd'),
                    to: format(today, 'yyyy-MM-dd')
                };
        }
    };

    // Обновляем fetchMatches для использования периода
    const fetchMatches = async (pageNum = 1, shouldRefresh = false) => {
        try {
            if (pageNum === 1) {
                setIsLoading(true);
            } else {
                setIsLoadingMore(true);
            }

            setError(null);
            api.init(token);

            const dateRange = getDateRange(selectedPeriod);
            const response = await get(
                `/match/matches/${selectedGame ? `${selectedGame.slug}` : ''}?page=${pageNum}&perPage=10&filter=%7B%7D&order=asc&sort=time&from=${dateRange.from}&to=${dateRange.to}&upcoming=true`
            );
            let filteredMatches = response.data;

            console.log(`Fetched ${filteredMatches.length} matches for page ${pageNum}`);

            if (shouldRefresh) {
                setMatches(filteredMatches);
            } else if (pageNum === 1) {
                setMatches(filteredMatches);
            } else {
                setMatches(prevMatches => [...prevMatches, ...filteredMatches]);
            }

            setHasMore(filteredMatches.length === 10);
            setPage(pageNum);
        } catch (error) {
            console.error('Error fetching matches:', error);
            setError('Failed to load matches. Please try again.');

            if (error.status === 401 || error.status === 403) {
                logout();
                navigation.replace('Login');
            }
        } finally {
            setIsLoading(false);
            setIsLoadingMore(false);
            setIsRefreshing(false);
        }
    };

    // Обработчик обновления (pull-to-refresh)
    const handleRefresh = useCallback(() => {
        setIsRefreshing(true);
        setPage(1);
        fetchMatches(1, true);
        fetchUserBets();
    }, [selectedGame]);

    // Обработчик загрузки дополнительных матчей
    const handleLoadMore = () => {
        if (!isLoadingMore && hasMore) {
            const nextPage = page + 1;
            console.log(`Loading more matches, page ${nextPage}`);
            fetchMatches(nextPage);
            setPage(nextPage);
        }
    };
    

    // Настройка автоматического обновления данных
    useEffect(() => {
        // Обновляем данные каждую минуту
        refreshIntervalRef.current = setInterval(() => {
            console.log('Auto-refreshing matches data');
            fetchMatches(page, true);
            fetchUserBets();
        }, 60000); // 60000 мс = 1 минута

        return () => {
            if (refreshIntervalRef.current) {
                clearInterval(refreshIntervalRef.current);
            }
        };
    }, [selectedGame, page]);

    useEffect(() => {
        if (!isAuthenticated || !token) {
            console.log("User not authenticated, redirecting to login");
            navigation.replace('Login');
            return;
        }

        fetchGames();
        fetchUserBets();
    }, [isAuthenticated, token]);

    useEffect(() => {
        if (selectedGame) {
            setPage(1);
            fetchMatches(1, true);
        }
    }, [selectedGame]);

    useEffect(() => {
        setPage(1);
        fetchMatches(1, true);
    }, [selectedPeriod]);

    const handleSort = () => {
        const sorted = [...matches].sort((a, b) => {
            const dateA = new Date(a.date);
            const dateB = new Date(b.date);
            return sortOrder === 'desc' ? dateA - dateB : dateB - dateA;
        });
        setMatches(sorted);
        setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    };

    

    const handleGameSelect = (game) => {
        setSelectedGame(game);
    };

    const handleMatchPress = (matchId) => {
        navigation.navigate('MatchDetails', { matchId });
    };

    const renderGameItem = ({ item }) => {
        const isSelected = selectedGame && selectedGame.id === item.id;
        return (
            <GameItem
                item={item}
                isSelected={isSelected}
                onSelect={handleGameSelect}
                gameImagesCache={gameImagesCache}
                setGameImagesCache={setGameImagesCache}
            />
        );
    };

    const renderMatchItem = ({ item }) => {
        return (
            <MatchPlace 
                match={item}
                userBets={userBets}
                onMatchPress={handleMatchPress}
            />
        );
    };

    const renderFooter = () => {
        if (!isLoadingMore) return null;

        return (
            <View className="py-4">
                <ActivityIndicator size="small" color="#0000ff" />
            </View>
        );
    };

    const renderPeriodSelector = () => {
        const periods = [
            { id: 'today', label: 'Today' },
            { id: 'tomorrow', label: 'Tomorrow' },
            { id: 'week', label: 'This Week' }
        ];

        return (
            <View className="flex-row justify-center mb-4">
                <View className="flex-row overflow-hidden bg-black border border-blue-500 rounded-lg">
                    {periods.map((period) => (
                        <TouchableOpacity
                            key={period.id}
                            onPress={() => setSelectedPeriod(period.id)}
                            className={`px-4 py-2 ${
                                selectedPeriod === period.id
                                    ? 'bg-blue-500'
                                    : 'bg-black'
                            }`}
                        >
                            <Text className={`text-sm ${
                                selectedPeriod === period.id
                                    ? 'text-white font-bold'
                                    : 'text-white'
                            }`}>
                                {period.label}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </View>
        );
    };

    return (
        <SafeAreaView className="flex-1 bg-theme-accent">
            <Header name="Matches" onSort={handleSort} type="log-out" />

            {/* Горизонтальный список игр */}
            <View className="py-2 bg-gray-900">
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={{ paddingHorizontal: 8 }}
                >
                    {games.map(game => (
                        <View key={game.id}>
                            {renderGameItem({ item: game })}
                        </View>
                    ))}
                </ScrollView>
            </View>

            {/* Селектор периода */}
            {renderPeriodSelector()}

            {isLoading ? (
                <View className="items-center justify-center flex-1">
                    <ActivityIndicator size="large" color="#FFFFFF" />
                    <Text className="mt-4 text-theme-primary">Loading matches...</Text>
                </View>
            ) : error ? (
                <View className="items-center justify-center flex-1 p-4">
                    <Text className="mb-4 text-center text-red-500">{error}</Text>
                    <TouchableOpacity
                        className="px-4 py-2 rounded-lg bg-primary"
                        onPress={() => {
                            setIsLoading(true);
                            setError(null);
                            fetchMatches(1, true);
                        }}
                    >
                        <Text className="text-white">Try Again</Text>
                    </TouchableOpacity>
                </View>
            ) : (
                <FlatList
                    ref={flatListRef}
                    data={matches}
                    renderItem={renderMatchItem}
                    keyExtractor={(item) => item.id.toString()}
                    contentContainerStyle={{ padding: 16 }}
                    onEndReached={handleLoadMore}
                    onEndReachedThreshold={0.5}
                    ListFooterComponent={renderFooter}
                    refreshControl={
                        <RefreshControl
                            refreshing={isRefreshing}
                            onRefresh={handleRefresh}
                            colors={['#0000ff']}
                        />
                    }
                    ListEmptyComponent={
                        <View className="items-center justify-center flex-1 p-4">
                            <Text className="text-gray-500">No matches found for {selectedGame?.name || 'selected game'}</Text>
                        </View>
                    }
                />
            )}
            <BottomNav />
        </SafeAreaView>
    );
}