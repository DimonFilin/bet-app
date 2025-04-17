import { useAuth } from '../../dataConnection/AuthContext';
import { View, Text, FlatList, TouchableOpacity, ActivityIndicator, Image, ScrollView, RefreshControl, Modal } from 'react-native';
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
import AsyncStorage from '@react-native-async-storage/async-storage';
import { handleBet } from './handleBet';

const gameImages = {
    'default': 'https://dimaf.edu.andarrr.co.uk/api/upload/default.webp',
};

const gameDisplayNames = {
    'Counter-Strike': 'CS:GO',
    'cs-go': 'CS:GO',
    'kog': 'King of Glory',
    'league-of-legends': 'LoL',
    'starcraft-2': 'SC2',
    'valorant': 'Valorant'
};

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
            console.error(`Error in image${slug}:`, error);
            return gameImages.default;
        }
    };

    useEffect(() => {
        getGameImage(item).then(url => {
            setImageSource(url);
        });
    }, [item]);

    return (
        <TouchableOpacity
            onPress={() => onSelect(item)}
            className={`items-center mx-2 p-2 ${isSelected ? 'bg-primary' : 'bg-gray-800'} flex-row`}
        >
            <Image
                source={{ uri: imageSource }}
                className="w-10 h-10 mr-2"
                resizeMode="contain"
            />
            <Text className="text-xs text-center text-white" numberOfLines={1}>
                {gameDisplayNames[item] || item}
            </Text>
        </TouchableOpacity>
    );
});

export default function MatchesScreen() {
    const { user, token, logout, isAuthenticated, updateUser } = useAuth();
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
    const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);
    const [selectedMatchIndex, setSelectedMatchIndex] = useState(null);
    const [isInitialLoading, setIsInitialLoading] = useState(true);
    const [successBet, setSuccessBet] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const [showErrorModal, setShowErrorModal] = useState(false);

    const CheckForUser = async () => {
        try {
            const response = await fetch(`${API_URL}/auth/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    email: user.email,
                    password: user.password,

                })
            });
            const data = await response.json()
            console.log("123");
            console.log({money: data.user.money});
            updateUser({money: data.user.money});
        } catch (error) {
            console.error('Error :', error);
            throw error;
        }
    };

    const fetchGames = async () => {
        try {
            console.log('Fetching games from API');
            const response = await get('/match/active-sport-types');
            console.log(response);
            console.log("RESP");
            
            if (Array.isArray(response)) {
                console.log(`Fetched ${response.length} games from API`);
                setGames(response);

                if (response.length > 0 && !selectedGame) {
                    setSelectedGame(response[0]);
                }
            } else {
                console.error('Response is not an array:', response);
                setGames([]);
            }
        } catch (error) {
            console.error('Error fetching games:', error);
            setGames([]);
        }
    };
    const preloadGameImages = async (gameSlugs) => {
        const imagePromises = gameSlugs.map(async (slug) => {
            try {
                const imageUrl = `https://dimaf.edu.andarrr.co.uk/api/upload/${slug}.webp`;
                const response = await fetch(imageUrl);
                
                if (response.ok) {
                    setGameImagesCache(prev => ({
                        ...prev,
                        [slug]: imageUrl
                    }));
                } else {
                    console.log(`Не удалось загрузить изображение для ${slug}, статус: ${response.status}`);
                    setGameImagesCache(prev => ({
                        ...prev,
                        [slug]: gameImages.default
                    }));
                }
            } catch (error) {
                console.error(`Error in getting image ${slug}:`, error);
                setGameImagesCache(prev => ({
                    ...prev,
                    [slug]: gameImages.default
                }));
            }
        });

        await Promise.all(imagePromises);
    };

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


    const initialLoad = async () => {
        try {
            setIsInitialLoading(true);
            setError(null);
            
            api.init(token);

            const gamesResponse = await get('/match/active-sport-types');
            if (!Array.isArray(gamesResponse)) {
                throw new Error('Invalid games response');
            }
            setGames(gamesResponse);

            // Загружаем ставки пользователя
            if (user && user.id) {
                const betsResponse = await get(`/bet/betByUserId/${user.id}`);
                setUserBets(betsResponse.data ?? []);
            }

            // Загружаем первую страницу матчей
            const dateRange = getDateRange(selectedPeriod);
            const matchesResponse = await get(
                `/match/matches/${gamesResponse[0] ? `${gamesResponse[0]}` : ''}?page=1&perPage=10&filter=%7B%7D&order=asc&sort=time&from=${dateRange.from}&to=${dateRange.to}&upcoming=true`
            );
            setMatches(matchesResponse.data);
            setSelectedGame(gamesResponse[0]);

            // Предзагружаем изображения игр
            await preloadGameImages(gamesResponse);

        } catch (error) {
            console.error('Error during initial load:', error);
            setError('Failed to load initial data. Please try again.');
        } finally {
            setIsInitialLoading(false);
            setIsLoading(false);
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
                `/match/matches/${selectedGame ? `${selectedGame}` : ''}?page=${pageNum}&perPage=10&filter=%7B%7D&order=asc&sort=time&from=${dateRange.from}&to=${dateRange.to}&upcoming=true`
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
            
            if (error.status === 401 || error.status === 403) {
                logout();
                navigation.replace('Login');
                return;
            }
            
            setError('Failed to load matches. Please try again.');
        } finally {
            setIsLoading(false);
            setIsLoadingMore(false);
            setIsRefreshing(false);
        }
    };

    const handleRefresh = useCallback(() => {
        setIsRefreshing(true);
        setPage(1);
        
        seamlessUpdateMatches().finally(() => {
            setIsRefreshing(false);
        });
        fetchUserBets();
    }, [selectedGame, selectedPeriod]);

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
        CheckForUser();
        // Обновляем данные каждую минуту
        refreshIntervalRef.current = setInterval(() => {
            console.log('Auto-refreshing matches data');
            // Используем новую функцию для бесшовного обновления
            seamlessUpdateMatches();
            fetchUserBets();
            // Обновляем данные пользователя
            CheckForUser();
        }, 60000); // 60000 мс = 1 минута

        return () => {
            if (refreshIntervalRef.current) {
                clearInterval(refreshIntervalRef.current);
            }
        };
    }, [selectedGame, selectedPeriod]);

    // Функция для бесшовного обновления матчей без сброса фокуса
    const seamlessUpdateMatches = async () => {
        try {
            api.init(token);

            const dateRange = getDateRange(selectedPeriod);
            const response = await get(
                `/match/matches/${selectedGame ? `${selectedGame}` : ''}?page=1&perPage=10&filter=%7B%7D&order=asc&sort=time&from=${dateRange.from}&to=${dateRange.to}&upcoming=true`
            );
            const newMatches = response.data;

            // Обновляем матчи, сохраняя фокус и состояние калькулятора
            setMatches(prevMatches => {
                // Создаем карту существующих матчей для быстрого поиска
                const existingMatchesMap = new Map();
                prevMatches.forEach(match => {
                    existingMatchesMap.set(match.id, match);
                });

                // Обновляем или добавляем новые матчи
                const updatedMatches = newMatches.map(newMatch => {
                    const existingMatch = existingMatchesMap.get(newMatch.id);
                    if (existingMatch) {
                        // Если матч существует, обновляем его, сохраняя некоторые поля
                        return {
                            ...newMatch,
                            // Сохраняем пользовательские данные, если они есть
                            userData: existingMatch.userData
                        };
                    } else {
                        // Если это новый матч, добавляем его
                        return newMatch;
                    }
                });

                // Проверяем, есть ли матчи, которые нужно удалить
                const newMatchesIds = new Set(newMatches.map(match => match.id));
                const matchesToKeep = prevMatches.filter(match => newMatchesIds.has(match.id));

                // Объединяем обновленные и сохраненные матчи
                const finalMatches = [...updatedMatches];
                
                // Добавляем матчи, которых нет в новом списке, но они были в предыдущем
                // и находятся после последнего матча в новом списке
                if (newMatches.length > 0) {
                    const lastNewMatchId = newMatches[newMatches.length - 1].id;
                    const additionalMatches = matchesToKeep.filter(match => {
                        const matchIndex = prevMatches.findIndex(m => m.id === match.id);
                        const lastNewMatchIndex = prevMatches.findIndex(m => m.id === lastNewMatchId);
                        return matchIndex > lastNewMatchIndex;
                    });
                    
                    finalMatches.push(...additionalMatches);
                }

                return finalMatches;
            });

            // Обновляем информацию о наличии дополнительных страниц
            setHasMore(newMatches.length === 10);
        } catch (error) {
            console.error('Error during seamless update:', error);
            // Не показываем ошибку пользователю при автоматическом обновлении
        }
    };

    useEffect(() => {
        if (!isAuthenticated || !token) {
            console.log("User not authenticated, redirecting to login");
            navigation.replace('Login');
            return;
        }

        initialLoad();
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

    const handleMatchPress = (matchId, index) => {
        if (isCalculatorOpen && selectedMatchIndex !== index) {
            // Если калькулятор открыт на другом матче, закрываем его
            setIsCalculatorOpen(false);
            setSelectedMatchIndex(null);
            return;
        }

        if (!isCalculatorOpen) {
            // Открываем калькулятор
            setSelectedMatchIndex(index);
            setIsCalculatorOpen(true);
            
            if (flatListRef.current) {
                flatListRef.current.scrollToIndex({
                    index,
                    animated: true,
                    viewPosition: 0
                });
            }
        }
    };

    const handleCalculatorClose = () => {
        setIsCalculatorOpen(false);
        setSelectedMatchIndex(null);
        
        // Очищаем сохраненные данные для выбранного матча
        if (selectedMatchIndex !== null && matches[selectedMatchIndex]) {
            const matchId = matches[selectedMatchIndex].id;
            AsyncStorage.removeItem(`bet_calculator_${matchId}`);
        }
    };

    const handlePlaceBet = async (betData) => {
        try {
            console.log('Placing bet:', betData);
            
            // Проверяем, достаточно ли денег у пользователя
            if (betData.amount > user.money) {
                setErrorMessage('Not enough money to place a bet');
                setShowErrorModal(true);
                return;
            }
            
            // Используем функцию handleBet из handleBet.js
            await handleBet(
                betData.amount.toString(),
                betData.teamId,
                user,
                token,
                betData.matchId,
                updateUser,
                (errorMsg) => {
                    setErrorMessage(errorMsg);
                    setShowErrorModal(true);
                },
                setSuccessBet,
                setShowModal,
                matches.find(match => match.id === betData.matchId)
            );
            
            // Обновляем список ставок пользователя
            await fetchUserBets();
            
            // Обновляем данные пользователя
            await CheckForUser();
            
            // Закрываем калькулятор
            setIsCalculatorOpen(false);
            setSelectedMatchIndex(null);
        } catch (error) {
            console.error('Error placing bet:', error);
            setErrorMessage('Error happend in placing bet');
            setShowErrorModal(true);
        }
    };

    const renderGameItem = ({ item }) => {
        const isSelected = selectedGame === item;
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

    const renderMatchItem = ({ item, index }) => {
        return (
            <MatchPlace 
                match={item}
                userBets={userBets}
                onMatchPress={handleMatchPress}
                index={index}
                isCalculatorOpen={isCalculatorOpen}
                isSelected={selectedMatchIndex === index}
                onCalculatorClose={handleCalculatorClose}
                totalMatches={matches.length}
                onPlaceBet={handlePlaceBet}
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
            <Header name="Matches" onSort={handleSort} type="add-money" />

            {isInitialLoading ? (
                <View className="items-center justify-center flex-1">
                    <ActivityIndicator size="large" color="#FFFFFF" />
                    <Text className="mt-4 text-theme-primary">Loading data...</Text>
                </View>
            ) : (
                <>
                    {/* Горизонтальный список игр */}
                    <View className="py-2 bg-gray-900">
                        <ScrollView
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={{ paddingHorizontal: 8 }}
                        >
                            {games.map(game => (
                                <View key={game}>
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
                            contentContainerStyle={{ 
                                padding: 16,
                                paddingBottom: 500 // Добавляем дополнительное пространство в конце списка
                            }}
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
                            onScrollToIndexFailed={(info) => {
                                const wait = new Promise(resolve => setTimeout(resolve, 500));
                                wait.then(() => {
                                    if (flatListRef.current) {
                                        flatListRef.current.scrollToIndex({
                                            index: info.index,
                                            animated: true
                                        });
                                    }
                                });
                            }}
                            scrollEnabled={!isCalculatorOpen} // Блокируем прокрутку при открытом калькуляторе
                        />
                    )}
                </>
            )}
            <BottomNav />
            
            {/* Модальное окно для отображения успешной ставки */}
            <Modal
                animationType="slide"
                transparent={true}
                visible={showModal}
                onRequestClose={() => setShowModal(false)}
            >
                <View className="items-center justify-center flex-1 bg-black bg-opacity-50">
                    <View className="w-4/5 p-6 bg-gray-800 rounded-lg">
                        <Text className="mb-4 text-xl text-center text-white">Ставка успешно размещена!</Text>
                        {successBet && (
                            <View className="mb-4">
                                <Text className="text-center text-white">Команда: {successBet.team}</Text>
                                <Text className="text-center text-white">Сумма: {successBet.amount}</Text>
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
            
            {/* Модальное окно для отображения ошибок */}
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
        </SafeAreaView>
    );
}