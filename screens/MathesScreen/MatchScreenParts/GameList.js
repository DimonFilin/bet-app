import React from 'react';
import { ScrollView, View, Dimensions } from 'react-native';
import { handleGameSelect } from './selectionHandlers';
import GameItem from '../components/GameItem/GameItem';
import PropTypes from 'prop-types';

const MemoizedGameItem = React.memo(
    ({ item, isSelected, onSelect, gameImagesCache = {}, setGameImagesCache = () => {} }) => {
        return (
            <GameItem
                item={item}
                isSelected={isSelected}
                onSelect={onSelect}
                gameImagesCache={gameImagesCache}
                setGameImagesCache={setGameImagesCache}
            />
        );
    }
);

MemoizedGameItem.displayName = 'MemoizedGameItem';
MemoizedGameItem.propTypes = {
    item: PropTypes.string.isRequired,
    isSelected: PropTypes.bool.isRequired,
    onSelect: PropTypes.func.isRequired,
    gameImagesCache: PropTypes.object.isRequired,
    setGameImagesCache: PropTypes.func.isRequired,
};

const GameList = ({
    games,
    selectedGame,
    setSelectedGame,
    gameImagesCache,
    setGameImagesCache,
}) => {
    const { width: SCREEN_WIDTH } = Dimensions.get('window');
    const PADDING_HORIZONTAL = SCREEN_WIDTH * 0.02;
    const renderGameItem = React.useCallback(
        ({ item }) => {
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
        },
        [selectedGame, gameImagesCache]
    );

    return (
        <View className="py-1">
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ paddingHorizontal: PADDING_HORIZONTAL }}
            >
                {games.map(game => (
                    <View key={game}>{renderGameItem({ item: game })}</View>
                ))}
            </ScrollView>
        </View>
    );
};

GameList.propTypes = {
    games: PropTypes.array.isRequired,
    selectedGame: PropTypes.string.isRequired,
    setSelectedGame: PropTypes.func.isRequired,
    gameImagesCache: PropTypes.object.isRequired,
    setGameImagesCache: PropTypes.func.isRequired,
};

export default GameList;
