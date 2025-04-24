import { useAuth } from '../../dataConnection/AuthContext';
import { View, FlatList, ActivityIndicator, RefreshControl, Text, Image, TouchableOpacity } from 'react-native';
import { useState, useEffect, useRef } from 'react';
import { api } from '../../dataConnection/apiRequests';
import Header from '../components/Header';
import { SafeAreaView } from 'react-native-safe-area-context';
import BottomNav from '../components/BottomNav';
import BetPlace from './components/BetPlace/BetPlace';
import { checkForUser } from './BetsScreenParts';

const PER_PAGE = 100;

export default function BetsScreen() {
    const { user, token, updateUser } = useAuth();
    const [bets, setBets] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const refreshIntervalRef = useRef(null);

    const loadPage = async (pageNumber) => {
        try {
            const response = await api.get(`/bet/betByUserId/${user.id}?page=${pageNumber}&perPage=${PER_PAGE}&filter={}`);
            console.log(response.data);
            setBets(response.data);
            setTotalPages(response.totalPages);
            setCurrentPage(pageNumber);
            setIsLoading(false);
        } catch (error) {
            console.error('Error loading page:', error);
            setIsLoading(false);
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
            <View className={`flex-row items-center justify-center py-4 ${position === 'top' ? 'border-b border-gray-700' : 'border-t border-gray-700'}`}>
                <TouchableOpacity 
                    onPress={handlePrevPage}
                    disabled={currentPage === 1}
                    className={`p-2 ${currentPage === 1 ? 'opacity-50' : ''}`}
                >
                    <Image 
                        source={require('../../assets/icons/back.png')} 
                        className={`w-6 h-6 ${position === 'top' ? 'rotate-180' : ''}`}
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
                        className={`w-6 h-6 ${position === 'bottom' ? 'rotate-180' : ''}`}
                    />
                </TouchableOpacity>
            </View>
        );
    };

    useEffect(() => {
        checkForUser(user, updateUser);
        setIsLoading(true);
        loadPage(1);

        refreshIntervalRef.current = setInterval(() => {
            updateCurrentPage();
            console.log('updateCurrentPage');
            checkForUser(user, updateUser);
        }, 30000);

        return () => {
            if (refreshIntervalRef.current) {
                clearInterval(refreshIntervalRef.current);
            }
        };
    }, [token, user.id]);

    const renderBetItem = ({ item }) => {
        return <BetPlace bet={item} />;
    };

    return (
        <SafeAreaView className="flex-1 bg-theme-base">
            <Header title="My Bets" />
            
            {isLoading ? (
                <View className="items-center justify-center flex-1">
                    <ActivityIndicator size="large" color="#FFFFFF" />
                </View>
            ) : (
                <View className="flex-1">
                    {currentPage > 1 && renderPageControls('top')}
                    
                    <FlatList
                        data={bets}
                        renderItem={renderBetItem}
                        keyExtractor={item => `bet-${item.id}-${item.matchId}-${item.team}`}
                        contentContainerStyle={{
                            padding: 16,
                            paddingBottom: 500
                        }}
                        ListEmptyComponent={
                            <View className="items-center justify-center flex-1 p-4">
                                <Text className="text-gray-500">No bets found</Text>
                            </View>
                        }
                    />

                    {renderPageControls('bottom')}
                </View>
            )}
            
            <BottomNav currentRoute="Bets" />
        </SafeAreaView>
    );
}
