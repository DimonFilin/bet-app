import React from 'react';
import { ScrollView, View } from 'react-native';
import { handleGameSelect } from './selectionHandlers';
import GameItem from '../components/GameItem/GameItem';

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
                contentContainerStyle={{ paddingHorizontal: 8 }}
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