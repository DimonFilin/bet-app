import React from 'react';
import { FlatList, View, Text, ActivityIndicator, RefreshControl } from 'react-native';
import BetPlace from './BetPlace/BetPlace';
import { memo } from 'react';
import renderPageControls from './renderPageControls';

const MemoizedBetItem = memo(({ bet }) => {
    return <BetPlace bet={bet} />;
});

const BetsList = ({
    bets,
    isLoading,
    isRefreshing,
    currentPage,
    totalPages,
    onRefresh,
    onPageChange
}) => {
    const renderItem = React.useCallback(({ item }) => {
        return <MemoizedBetItem bet={item} />;
    }, []);

    const keyExtractor = React.useCallback((item) => {
        return `bet-${item.id}-${item.matchId}-${item.team}`;
    }, []);

    if (isLoading) {
        return (
            <View className="items-center justify-center flex-1">
                <ActivityIndicator size="large" color="#FFFFFF" />
            </View>
        );
    }

    return (
        <FlatList
            data={bets}
            renderItem={renderItem}
            keyExtractor={keyExtractor}
            contentContainerStyle={{
                paddingHorizontal: 16,
                paddingVertical: 8
            }}
            initialNumToRender={10}
            maxToRenderPerBatch={10}
            windowSize={10}
            removeClippedSubviews={true}
            refreshControl={
                <RefreshControl
                    refreshing={isRefreshing}
                    onRefresh={onRefresh}
                    colors={['#0000ff']}
                />
            }
            ListHeaderComponent={
                currentPage > 1 ? renderPageControls('top', currentPage, totalPages, onPageChange) : null
            }
            ListFooterComponent={
                currentPage < totalPages ? renderPageControls('bottom', currentPage, totalPages, onPageChange) : null
            }
            ListEmptyComponent={
                <View className="items-center justify-center flex-1 p-4">
                    <Text className="text-base text-gray-500">No votes found</Text>
                </View>
            }
        />
    );
};

export default BetsList;
