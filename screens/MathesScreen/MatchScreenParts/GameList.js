import React from 'react';
import { ScrollView, View, Dimensions } from 'react-native';
import { handleGameSelect } from './selectionHandlers';
import GameItem from '../components/GameItem/GameItem';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const PADDING_HORIZONTAL = SCREEN_WIDTH * 0.02; // 2% от ширины экрана

const MemoizedGameItem = React.memo(({ item, isSelected, onSelect, gameImagesCache, setGameImagesCache }) => {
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

export const GameList = ({ games, selectedGame, setSelectedGame, gameImagesCache, setGameImagesCache }) => {
    const renderGameItem = React.useCallback(({ item }) => {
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

    return (
        <View className="py-2">
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ paddingHorizontal: PADDING_HORIZONTAL }}
            >
                {games.map(game => (
                    <View key={game}>
                        {renderGameItem({ item: game })}
                    </View>
                ))}
            </ScrollView>
        </View>
    );
}; 