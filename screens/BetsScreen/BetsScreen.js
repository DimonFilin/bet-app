import { useAuth } from '../../dataConnection/AuthContext';
import { View, FlatList, ActivityIndicator, Text, Image, TouchableOpacity, RefreshControl } from 'react-native';
import { useState, useEffect, useRef, useCallback, memo } from 'react';
import { api } from '../../dataConnection/apiRequests';
import Header from '../components/Header';
import { SafeAreaView } from 'react-native-safe-area-context';
import BottomNav from '../components/BottomNav';
import BetPlace from './components/BetPlace/BetPlace';
import { checkForUser } from './BetsScreenParts';

const PER_PAGE = 10;

// Мемоизированный компонент для рендеринга элемента списка
const MemoizedBetItem = memo(({ bet }) => {
    return <BetPlace bet={bet} />;
});

export default function BetsScreen() {
    const { user, token, updateUser } = useAuth();
    const [bets, setBets] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isRefreshing, setIsRefreshing] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const refreshIntervalRef = useRef(null);

    const loadPage = async (pageNumber) => {
        try {
            const response = await api.get(`/bet/betByUserId/${user.id}?page=${pageNumber}&perPage=${PER_PAGE}&filter={}`);
            setBets(response.data);
            setTotalPages(response.totalPages);
            setCurrentPage(pageNumber);
            setIsLoading(false);
            setIsRefreshing(false);
        } catch (error) {
            console.error('Error loading page:', error);
            setIsLoading(false);
            setIsRefreshing(false);
        }
    };

    const updateCurrentPage = async () => {
        try {
            const response = await api.get(`/bet/betByUserId/${user.id}?page=${currentPage}&perPage=${PER_PAGE}&filter={}`);
            if (response.data.length > 0) {
                setBets(prevBets => {
                    const newBets = [...prevBets];
                    response.data.forEach((newBet, index) => {
                        const existingBet = prevBets[index];
                        if (!existingBet || existingBet.id !== newBet.id || 
                            existingBet.status !== newBet.status || 
                            existingBet.sum !== newBet.sum) {
                            newBets[index] = newBet;
                        }
                    });
                    return newBets;
                });
            }
        } catch (error) {
            console.error('Error updating current page:', error);
        }
    };

    const handleRefresh = async () => {
        setIsRefreshing(true);
        await loadPage(currentPage);
    };

    const handlePrevPage = () => {
        if (currentPage > 1) {
            setIsLoading(true);
            loadPage(currentPage - 1);
        }
    };

    const handleNextPage = () => {
        if (currentPage < totalPages) {
            setIsLoading(true);
            loadPage(currentPage + 1);
        }
    };

    const renderPageControls = (position = 'bottom') => {
        if (position === 'bottom' && currentPage === totalPages) return null;
        if (position === 'top' && currentPage === 1) return null;

        return (
            <View className={`flex-row items-center justify-center py-2 ${position === 'top' ? 'border-b border-gray-700' : 'border-t border-gray-700'}`}>
                <TouchableOpacity 
                    onPress={handlePrevPage}
                    disabled={currentPage === 1}
                    className={`p-2 ${currentPage === 1 ? 'opacity-50' : ''}`}
                >
                    <Image 
                        source={require('../../assets/icons/back.png')} 
                        className={`w-6 h-6 '}`}
                    />
                </TouchableOpacity>
                <Text className="mx-4 text-white">
                    Страница {currentPage} из {totalPages}
                </Text>
                <TouchableOpacity 
                    onPress={handleNextPage}
                    disabled={currentPage === totalPages}
                    className={`p-2 ${currentPage === totalPages ? 'opacity-50' : ''}`}
                >
                    <Image 
                        source={require('../../assets/icons/back.png')} 
                        className={`w-6 h-6 rotate-[180deg] bg-orange-200'}`}
                    />
                </TouchableOpacity>
            </View>
        );
    };

    // Мемоизированная функция рендеринга элемента
    const renderItem = useCallback(({ item }) => {
        return <MemoizedBetItem bet={item} />;
    }, []);

    // Мемоизированная функция для keyExtractor
    const keyExtractor = useCallback((item) => {
        return `bet-${item.id}-${item.matchId}-${item.team}`;
    }, []);

    useEffect(() => {
        checkForUser(user, updateUser);
        setIsLoading(true);
        loadPage(1);

        refreshIntervalRef.current = setInterval(() => {
            updateCurrentPage();
            checkForUser(user, updateUser);
        }, 30000);

        return () => {
            if (refreshIntervalRef.current) {
                clearInterval(refreshIntervalRef.current);
            }
        };
    }, [token, user.id]);

    return (
        <SafeAreaView className="flex-1 bg-theme-base">
            <Header title="My votes" />
            
            {isLoading ? (
                <View className="items-center justify-center flex-1">
                    <ActivityIndicator size="large" color="#FFFFFF" />
                </View>
            ) : (
                <FlatList
                    data={bets}
                    renderItem={renderItem}
                    keyExtractor={keyExtractor}
                    contentContainerStyle={{
                        paddingHorizontal: 16
                    }}
                    initialNumToRender={10}
                    maxToRenderPerBatch={10}
                    windowSize={10}
                    removeClippedSubviews={true}
                    refreshControl={
                        <RefreshControl
                            refreshing={isRefreshing}
                            onRefresh={handleRefresh}
                            colors={['#0000ff']}
                        />
                    }
                    ListHeaderComponent={
                        currentPage > 1 ? renderPageControls('top') : null
                    }
                    ListFooterComponent={
                        currentPage < totalPages ? renderPageControls('bottom') : null
                    }
                    ListEmptyComponent={
                        <View className="items-center justify-center flex-1 p-4">
                            <Text className="text-gray-500">No bets found</Text>
                        </View>
                    }
                />
            )}
            
            <BottomNav currentRoute="Bets" />
        </SafeAreaView>
    );
}
