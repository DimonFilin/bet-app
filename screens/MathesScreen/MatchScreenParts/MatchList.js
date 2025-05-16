import React from 'react';
import { FlatList, View, ActivityIndicator, RefreshControl } from 'react-native';
import { handleLoadMore, handleRefresh } from './refreshHandlers';
import { handleMatchPress, handleCalculatorClose } from './selectionHandlers';
import { handlePlaceBet } from './betHandlers';
import MatchPlace from '../components/MatchPlace/MatchPlace';
import NoMatches from '../components/NoMatches';
import { fetchUserBets, checkForUser } from './userFunctions';
import { MatchListPropTypes, MemoizedMatchPlacePropTypes } from './MatchList.types';

const MemoizedMatchPlace = React.memo(
    ({
        match,
        userBets,
        onMatchPress,
        index,
        isCalculatorOpen,
        isSelected,
        onCalculatorClose,
        totalMatches,
        onPlaceBet,
        shouldReset,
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
                shouldReset={shouldReset}
            />
        );
    }
);

MemoizedMatchPlace.displayName = 'MemoizedMatchPlace';
MemoizedMatchPlace.propTypes = MemoizedMatchPlacePropTypes;

const MatchList = ({
    matches,
    userBets,
    isCalculatorOpen,
    selectedMatchIndex,
    setIsCalculatorOpen,
    setSelectedMatchIndex,
    flatListRef,
    isLoadingMore,
    hasMore,
    page,
    fetchMatches,
    setPage,
    isRefreshing,
    setIsRefreshing,
    seamlessUpdateMatches,
    selectedGame,
    selectedPeriod,
    token,
    setMatches,
    setHasMore,
    user,
    updateUser,
    navigation,
    setUserBets,
}) => {
    const renderMatchItem = React.useCallback(
        ({ item, index }) => {
            return (
                <MemoizedMatchPlace
                    match={item}
                    userBets={userBets}
                    onMatchPress={() =>
                        handleMatchPress(
                            item.id,
                            index,
                            isCalculatorOpen,
                            selectedMatchIndex,
                            setIsCalculatorOpen,
                            setSelectedMatchIndex,
                            flatListRef
                        )
                    }
                    index={index}
                    isCalculatorOpen={isCalculatorOpen}
                    isSelected={selectedMatchIndex === index}
                    onCalculatorClose={() =>
                        handleCalculatorClose(
                            setIsCalculatorOpen,
                            setSelectedMatchIndex,
                            selectedMatchIndex,
                            matches
                        )
                    }
                    totalMatches={matches.length}
                    onPlaceBet={betData =>
                        handlePlaceBet(
                            betData,
                            user,
                            token,
                            updateUser,
                            matches,
                            () => fetchUserBets(user, token, setUserBets),
                            () => checkForUser(user, updateUser),
                            setIsCalculatorOpen,
                            setSelectedMatchIndex,
                            navigation,
                            setUserBets
                        )
                    }
                    shouldReset={isCalculatorOpen && selectedMatchIndex !== index}
                />
            );
        },
        [
            userBets,
            isCalculatorOpen,
            selectedMatchIndex,
            matches,
            user,
            token,
            navigation,
            setUserBets,
        ]
    );

    const keyExtractor = React.useCallback(item => item.id.toString(), []);

    const renderFooter = () => {
        if (!isLoadingMore) return null;
        return (
            <View className="py-4">
                <ActivityIndicator size="small" color="#FFFFFF" />
            </View>
        );
    };

    return (
        <FlatList
            ref={flatListRef}
            data={matches}
            renderItem={renderMatchItem}
            keyExtractor={keyExtractor}
            contentContainerStyle={{
                paddingHorizontal: 16,
                paddingBottom: 150,
            }}
            initialNumToRender={10}
            maxToRenderPerBatch={10}
            windowSize={10}
            removeClippedSubviews={true}
            onEndReached={() =>
                handleLoadMore(
                    isLoadingMore,
                    hasMore,
                    page,
                    nextPage =>
                        fetchMatches(
                            nextPage,
                            false,
                            selectedGame,
                            selectedPeriod,
                            token,
                            setMatches,
                            setHasMore,
                            setPage,
                            setIsRefreshing
                        ),
                    setPage
                )
            }
            onEndReachedThreshold={0.5}
            ListFooterComponent={renderFooter}
            refreshControl={
                <RefreshControl
                    refreshing={isRefreshing}
                    onRefresh={() =>
                        handleRefresh(
                            setIsRefreshing,
                            setPage,
                            () =>
                                seamlessUpdateMatches(
                                    selectedGame,
                                    selectedPeriod,
                                    token,
                                    setMatches,
                                    setHasMore
                                ),
                            fetchUserBets,
                            selectedGame,
                            selectedPeriod
                        )
                    }
                    colors={['#0000ff']}
                />
            }
            ListEmptyComponent={<NoMatches />}
            onScrollToIndexFailed={info => {
                const wait = new Promise(resolve => setTimeout(resolve, 500));
                wait.then(() => {
                    if (flatListRef.current) {
                        flatListRef.current.scrollToIndex({
                            index: info.index,
                            animated: true,
                        });
                    }
                });
            }}
            scrollEnabled={!isCalculatorOpen}
        />
    );
};

MatchList.propTypes = MatchListPropTypes;

export default MatchList;
