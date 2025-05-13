import React from 'react';
import {
    FlatList,
    View,
    Text,
    ActivityIndicator,
    RefreshControl,
    TouchableOpacity,
} from 'react-native';
import BetPlace from './BetPlace/BetPlace';
import { memo } from 'react';
import renderPageControls from './renderPageControls';
import PropTypes from 'prop-types';
import AdaptiveText from '../../components/AdaptiveText';

const MemoizedBetItem = memo(({ bet }) => {
    return <BetPlace bet={bet} />;
});

MemoizedBetItem.displayName = 'MemoizedBetItem';
MemoizedBetItem.propTypes = {
    bet: PropTypes.object.isRequired,
};

const BetsList = ({
    bets,
    isLoading,
    isRefreshing,
    currentPage,
    totalPages,
    onRefresh,
    onPageChange,
    setIsLoading,
    loadPage,
    error,
}) => {
    const renderItem = React.useCallback(({ item }) => {
        return <MemoizedBetItem bet={item} />;
    }, []);

    const keyExtractor = React.useCallback(item => {
        return `bet-${item.id}-${item.matchId}-${item.team}`;
    }, []);

    if (error) {
        return (
            <View className="items-center justify-center flex-1 p-4">
                <AdaptiveText size="base" className2="mb-4 text-center text-red-500">
                    {'No internet connection. Please, check your internet connection and try again'}
                </AdaptiveText>
                <TouchableOpacity
                    className="px-4 py-2 rounded-lg bg-primary"
                    onPress={() => {
                        setIsLoading(true);
                        loadPage(currentPage);
                    }}
                >
                    <AdaptiveText size="base" className2="text-white">
                        Try Again
                    </AdaptiveText>
                </TouchableOpacity>
            </View>
        );
    }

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
                paddingVertical: 8,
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
                currentPage > 1
                    ? renderPageControls(
                          'top',
                          currentPage,
                          totalPages,
                          onPageChange,
                          setIsLoading,
                          loadPage
                      )
                    : null
            }
            ListFooterComponent={
                currentPage < totalPages
                    ? renderPageControls('bottom', currentPage, totalPages, onPageChange)
                    : null
            }
            ListEmptyComponent={
                <View className="items-center justify-center flex-1 p-4">
                    <Text className="text-base text-gray-500">No votes found</Text>
                </View>
            }
        />
    );
};

BetsList.propTypes = {
    bets: PropTypes.array.isRequired,
    isLoading: PropTypes.bool.isRequired,
    isRefreshing: PropTypes.bool.isRequired,
    currentPage: PropTypes.number.isRequired,
    totalPages: PropTypes.number.isRequired,
    onRefresh: PropTypes.func.isRequired,
    onPageChange: PropTypes.func.isRequired,
    setIsLoading: PropTypes.func.isRequired,
    loadPage: PropTypes.func.isRequired,
    error: PropTypes.string,
};

export default BetsList;
