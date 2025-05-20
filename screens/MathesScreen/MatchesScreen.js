import { useAuth } from '../../dataConnection/AuthContext';
import { View, TouchableOpacity, ActivityIndicator } from 'react-native';
import React, { useState, useEffect, useRef } from 'react';
import Header from '../components/Header';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import BottomNav from '../components/BottomNav';
import PeriodSelector from './components/PeriodSelector/PeriodSelector';
import {
    checkForUser,
    fetchUserBets,
    preloadGameImages,
    initialLoad,
    fetchMatches,
    seamlessUpdateMatches,
    GameList,
    MatchList,
} from './MatchScreenParts';
import AdaptiveText from '../components/AdaptiveText';
import { checkInternetConnection } from '../../hooks/useNetworkStatus';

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
    const [hasInternet, setHasInternet] = useState(true);

    useEffect(() => {
        const checkConnection = async () => {
            const isConnected = await checkInternetConnection();
            setHasInternet(isConnected);
        };
        
        checkConnection();
        const interval = setInterval(checkConnection, 5000);
        
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        checkForUser(user, updateUser);
        fetchUserBets(user, token, setUserBets);
        refreshIntervalRef.current = setInterval(() => {
            if (selectedGame) {
                seamlessUpdateMatches(selectedGame, selectedPeriod, token, setMatches, setHasMore);
                fetchUserBets(user, token, setUserBets);
                checkForUser(user, updateUser);
            }
        }, 60000);

        return () => {
            if (refreshIntervalRef.current) {
                clearInterval(refreshIntervalRef.current);
            }
        };
    }, [selectedGame, selectedPeriod]);

    useEffect(() => {
        if (!isAuthenticated || !token) {
            navigation.replace('Login');
            return;
        }

        initialLoad(
            token,
            user,
            setGames,
            setUserBets,
            selectedPeriod,
            setMatches,
            setSelectedGame,
            preloadGameImages,
            setIsInitialLoading,
            setIsLoading,
            setError,
            setGameImagesCache
        ).catch(error => {
            console.error('Error during initial load:', error);
            setError('Failed to load initial data. Please try again.');
            setIsInitialLoading(false);
            setIsLoading(false);
        });
    }, [isAuthenticated, token]);

    useEffect(() => {
        if (selectedGame) {
            setPage(1);
            setIsCalculatorOpen(false);
            setSelectedMatchIndex(null);
            fetchMatches(
                1,
                true,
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
            );
        }
    }, [selectedGame]);

    useEffect(() => {
        setPage(1);
        setIsCalculatorOpen(false);
        setSelectedMatchIndex(null);
        fetchMatches(
            1,
            true,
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
        );
    }, [selectedPeriod]);

    return (
        <SafeAreaView className="flex-1 bg-theme-base">
            <Header title="Play" />
            {isInitialLoading ? (
                <View className="items-center justify-center flex-1">
                    <ActivityIndicator size="large" color="#FFFFFF" />
                </View>
            ) : (
                <>
                    <GameList
                        games={games}
                        selectedGame={selectedGame}
                        setSelectedGame={setSelectedGame}
                        gameImagesCache={gameImagesCache}
                        setGameImagesCache={setGameImagesCache}
                    />

                    {hasInternet && (
                        <PeriodSelector
                            selectedPeriod={selectedPeriod}
                            onSelectPeriod={setSelectedPeriod}
                        />
                    )}

                    {isLoading ? (
                        <View className="items-center justify-center flex-1">
                            <ActivityIndicator size="large" color="#FFFFFF" />
                        </View>
                    ) : error ? (
                        <View className="items-center justify-center flex-1 p-4">
                            <AdaptiveText size="base" className2="mb-4 text-center text-red-500">
                                {error}
                            </AdaptiveText>
                            <TouchableOpacity
                                className="px-4 py-2 rounded-lg bg-primary"
                                onPress={() => {
                                    setIsLoading(true);
                                    setError(null);
                                    fetchMatches(
                                        1,
                                        true,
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
                                    );
                                }}
                            >
                                <AdaptiveText size="base" className2="text-white">
                                    Try Again
                                </AdaptiveText>
                            </TouchableOpacity>
                        </View>
                    ) : (
                        <MatchList
                            matches={matches}
                            userBets={userBets}
                            isCalculatorOpen={isCalculatorOpen}
                            selectedMatchIndex={selectedMatchIndex}
                            setIsCalculatorOpen={setIsCalculatorOpen}
                            setSelectedMatchIndex={setSelectedMatchIndex}
                            flatListRef={flatListRef}
                            isLoadingMore={isLoadingMore}
                            hasMore={hasMore}
                            page={page}
                            fetchMatches={fetchMatches}
                            setPage={setPage}
                            isRefreshing={isRefreshing}
                            seamlessUpdateMatches={seamlessUpdateMatches}
                            selectedGame={selectedGame}
                            selectedPeriod={selectedPeriod}
                            token={token}
                            setMatches={setMatches}
                            setHasMore={setHasMore}
                            user={user}
                            updateUser={updateUser}
                            navigation={navigation}
                            fetchUserBets={fetchUserBets}
                            checkForUser={checkForUser}
                            setUserBets={setUserBets}
                            setIsRefreshing={setIsRefreshing}
                        />
                    )}
                </>
            )}
            <BottomNav currentRoute="Matches" />
        </SafeAreaView>
    );
}
