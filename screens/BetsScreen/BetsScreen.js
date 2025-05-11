import { useAuth } from '../../dataConnection/AuthContext';
import { View } from 'react-native';
import React, { useState, useEffect, useRef } from 'react';
import { api } from '../../dataConnection/apiRequests';
import Header from '../components/Header';
import { SafeAreaView } from 'react-native-safe-area-context';
import BottomNav from '../components/BottomNav';
import { checkForUser, sortBetsByMatchTime } from './BetsScreenParts';
import BetsList from './components/BetsList';

const PER_PAGE = 100;

export default function BetsScreen() {
    const { user, token, updateUser } = useAuth();
    const [bets, setBets] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isRefreshing, setIsRefreshing] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const refreshIntervalRef = useRef(null);

    const loadPage = async pageNumber => {
        try {
            const response = await api.get(
                `/bet/betByUserId/${user.id}?page=${pageNumber}&perPage=${PER_PAGE}&filter={}`
            );
            const sortedBets = sortBetsByMatchTime(response.data);
            setBets(sortedBets);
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
            const response = await api.get(
                `/bet/betByUserId/${user.id}?page=${currentPage}&perPage=${PER_PAGE}&filter={}`
            );
            if (response.data.length > 0) {
                const sortedNewBets = sortBetsByMatchTime(response.data);
                setBets(prevBets => {
                    const newBets = [...prevBets];
                    sortedNewBets.forEach((newBet, index) => {
                        const existingBet = prevBets[index];
                        if (
                            !existingBet ||
                            existingBet.id !== newBet.id ||
                            existingBet.status !== newBet.status ||
                            existingBet.sum !== newBet.sum
                        ) {
                            newBets[index] = newBet;
                        }
                    });
                    return sortBetsByMatchTime(newBets);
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

    const handlePageChange = newPage => {
        loadPage(newPage);
    };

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
        <SafeAreaView className="flex-1 w-full bg-theme-base">
            <Header title="My votes" />
            <View className="flex-1 w-full">
                <BetsList
                    bets={bets}
                    isLoading={isLoading}
                    setIsLoading={setIsLoading}
                    loadPage={loadPage}
                    isRefreshing={isRefreshing}
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onRefresh={handleRefresh}
                    onPageChange={handlePageChange}
                />
            </View>
            <BottomNav currentRoute="Bets" />
        </SafeAreaView>
    );
}
