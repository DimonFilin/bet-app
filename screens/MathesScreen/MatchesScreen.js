import { useAuth } from '../../dataConnection/AuthContext';
import { View, Text, FlatList, TouchableOpacity, ActivityIndicator, ScrollView, RefreshControl } from 'react-native';
import { useState, useEffect, useRef, useCallback, memo } from 'react';
import { api } from '../../dataConnection/apiRequests';
import Header from '../components/Header';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import BottomNav from '../components/BottomNav';
import MatchPlace from './components/MatchPlace/MatchPlace';
import React from 'react';
import GameItem from './components/GameItem/GameItem';
import PeriodSelector from './components/PeriodSelector/PeriodSelector';
import InfoModal from '../components/CustomModals';
import {
    checkForUser,
    fetchUserBets,
    preloadGameImages,
    initialLoad,
    fetchMatches,
    seamlessUpdateMatches,
    handleRefresh,
    handleLoadMore,
    handleGameSelect,
    handleMatchPress,
    handleCalculatorClose,
    handlePlaceBet
} from './MatchScreenParts';

import defaultGameImage from '../../assets/icons/game.png';
const gameImages = {
    'default': defaultGameImage,
};

// Мемоизированные компоненты
const MemoizedGameItem = memo(({ item, isSelected, onSelect, gameImagesCache, setGameImagesCache }) => {
    return (
        <GameItem
            item={item}
            isSelected={isSelected}
            onSelect={onSelect}
            gameImagesCache={gameImagesCache}
            setGameImagesCache={setGameImagesCache}
        />
    );
});

const MemoizedMatchPlace = memo(({ 
    match, 
    userBets, 
    onMatchPress, 
    index, 
    isCalculatorOpen, 
    isSelected, 
    onCalculatorClose, 
    totalMatches,
    onPlaceBet 
}) => {
    return (
        <MatchPlace
            match={match}
            userBets={userBets}
            onMatchPress={onMatchPress}
            index={index}
            isCalculatorOpen={isCalculatorOpen}
            isSelected={isSelected}
            onCalculatorClose={onCalculatorClose}
            totalMatches={totalMatches}
            onPlaceBet={onPlaceBet}
        />
    );
});

export default function MatchesScreen() {
    const { user, token, logout, isAuthenticated, updateUser } = useAuth();
    const [matches, setMatches] = useState([]);
    const [games, setGames] = useState([]);
    const [selectedGame, setSelectedGame] = useState(null);
    const navigation = useNavigation();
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

    useEffect(() => {
        checkForUser(user, updateUser);
        refreshIntervalRef.current = setInterval(() => {
            seamlessUpdateMatches(
                selectedGame,
                selectedPeriod,
                token,
                setMatches,
                setHasMore
            );
            fetchUserBets(user, token, setUserBets);
            checkForUser(user, updateUser);
        }, 60000);

        return () => {
            if (refreshIntervalRef.current) {
                clearInterval(refreshIntervalRef.current);
            }
        };
    }, [selectedGame, selectedPeriod]);

    useEffect(() => {
        if (!isAuthenticated || !token) {
            console.log("User not authenticated, redirecting to login");
            navigation.replace('Login');
            return;
        }

        initialLoad(token, user, setGames, setUserBets, selectedPeriod, setMatches,
            setSelectedGame, preloadGameImages, setIsInitialLoading, setIsLoading,
            setError, setGameImagesCache
        );
    }, [isAuthenticated, token]);

    useEffect(() => {
        if (selectedGame) {
            setPage(1);
            fetchMatches(
                1, true, selectedGame, selectedPeriod, token, setMatches, setHasMore,
                setPage, setIsLoading, setIsLoadingMore, setIsRefreshing, setError,
                logout, navigation
            );
        }
    }, [selectedGame]);

    useEffect(() => {
        setPage(1);
        fetchMatches(
            1, true, selectedGame, selectedPeriod, token, setMatches,
            setHasMore, setPage, setIsLoading, setIsLoadingMore, setIsRefreshing,
            setError, logout, navigation
        );
    }, [selectedPeriod]);

    // Мемоизированные функции рендеринга
    const renderGameItem = useCallback(({ item }) => {
        const isSelected = selectedGame === item;
        return (
            <MemoizedGameItem
                item={item}
                isSelected={isSelected}
                onSelect={() => handleGameSelect(item, setSelectedGame)}
                gameImagesCache={gameImagesCache}
                setGameImagesCache={setGameImagesCache}
            />
        );
    }, [selectedGame, gameImagesCache]);

    const renderMatchItem = useCallback(({ item, index }) => {
        return (
            <MemoizedMatchPlace
                match={item}
                userBets={userBets}
                onMatchPress={() => handleMatchPress(item.id, index, isCalculatorOpen, selectedMatchIndex, setIsCalculatorOpen, setSelectedMatchIndex, flatListRef)}
                index={index}
                isCalculatorOpen={isCalculatorOpen}
                isSelected={selectedMatchIndex === index}
                onCalculatorClose={() => handleCalculatorClose(setIsCalculatorOpen, setSelectedMatchIndex, selectedMatchIndex, matches)}
                totalMatches={matches.length}
                onPlaceBet={(betData) =>
                    handlePlaceBet(betData, user, token, updateUser, setErrorMessage, setShowErrorModal, setSuccessBet, setShowModal, matches, () => fetchUserBets(user, token, setUserBets), () => checkForUser(user, updateUser), setIsCalculatorOpen, setSelectedMatchIndex, navigation)
                }
            />
        );
    }, [userBets, isCalculatorOpen, selectedMatchIndex, matches, user, token, navigation]);

    const keyExtractor = useCallback((item) => item.id.toString(), []);

    const renderFooter = () => {
        if (!isLoadingMore) return null;

        return (
            <View className="py-4">
                <ActivityIndicator size="small" color="#FFFFFF" />
            </View>
        );
    };

    return (
        <SafeAreaView className="flex-1 bg-theme-base">
            <Header title="Play" />
            {/* onSort={() => handleSort(matches, sortOrder, setMatches, setSortOrder)} */}
            {isInitialLoading ? (
                <View className="items-center justify-center flex-1">
                    <ActivityIndicator size="large" color="#FFFFFF" />
                    <Text className="mt-4 text-theme-primary">Loading data...</Text>
                </View>
            ) : (
                <>
                    <View className="py-2">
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

                    <PeriodSelector
                        selectedPeriod={selectedPeriod}
                        onSelectPeriod={setSelectedPeriod}
                    />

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
                                    fetchMatches(
                                        1, true, selectedGame, selectedPeriod, token, setMatches,
                                        setHasMore, setPage, setIsLoading, setIsLoadingMore,
                                        setIsRefreshing, setError, logout, navigation
                                    );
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
                            keyExtractor={keyExtractor}
                            contentContainerStyle={{
                                padding: 16,
                                paddingBottom:150
                            }}
                            initialNumToRender={10}
                            maxToRenderPerBatch={10}
                            windowSize={10}
                            removeClippedSubviews={true}
                            onEndReached={() => handleLoadMore(
                                isLoadingMore,
                                hasMore,
                                page,
                                (nextPage) => fetchMatches(
                                    nextPage,
                                    false,
                                    selectedGame,
                                    selectedPeriod,
                                    token,
                                    setMatches,
                                    setHasMore,
                                    setPage,
                                    setIsLoading,
                                    setIsLoadingMore,
                                    setIsRefreshing,
                                    setError,
                                    logout,
                                    navigation
                                ),
                                setPage
                            )}
                            onEndReachedThreshold={0.5}
                            ListFooterComponent={renderFooter}
                            refreshControl={
                                <RefreshControl
                                    refreshing={isRefreshing}
                                    onRefresh={() => handleRefresh(
                                        setIsRefreshing,
                                        setPage,
                                        () => seamlessUpdateMatches(
                                            selectedGame,
                                            selectedPeriod,
                                            token,
                                            setMatches,
                                            setHasMore
                                        ),
                                        fetchUserBets,
                                        selectedGame,
                                        selectedPeriod
                                    )}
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
                            scrollEnabled={!isCalculatorOpen}
                        />
                    )}
                </>
            )}
            <BottomNav currentRoute="Matches" />

            <InfoModal
                showModal={showModal}
                setShowModal={setShowModal}
                type="success"
                title="Bet successful!"
                details={successBet ? {
                    Team: successBet.team,
                    Sum: successBet.amount
                } : null}
            />

            <InfoModal
                showModal={showErrorModal}
                setShowModal={setShowErrorModal}
                type="error"
                title="Error"
                message={errorMessage}
            />
        </SafeAreaView>
    );
}