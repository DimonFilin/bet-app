import React, { useState, useEffect } from 'react';
import { TouchableOpacity, Text, Image } from 'react-native';
import defaultGameImage from '../../../../assets/icons/game.png';

const gameDisplayNames = {
    'Counter-Strike': 'CS:GO',
    'cs-go': 'CS:GO',
    'kog': 'King of Glory',
    'league-of-legends': 'LoL',
    'starcraft-2': 'SC2',
    'valorant': 'Valorant'
};

const GameItem = ({ item, isSelected, onSelect, gameImagesCache, setGameImagesCache }) => {
    const [imageSource, setImageSource] = useState(defaultGameImage);

    const getGameImage = async (slug) => {
        if (gameImagesCache[slug]) {
            return gameImagesCache[slug];
        }

        try {
            const imageUrl = `https://dimaf.edu.andarrr.co.uk/api/upload/${slug}.webp`;
            const response = await fetch(imageUrl);
            
            if (response.ok) {
                setGameImagesCache(prev => ({
                    ...prev,
                    [slug]: imageUrl
                }));
                return imageUrl;
            } else {
                return defaultGameImage;
            }
        } catch (error) {
            console.error(`Error in image${slug}:`, error);
            return defaultGameImage;
        }
    };

    useEffect(() => {
        getGameImage(item).then(url => {
            setImageSource(url);
        });
    }, [item]);

    return (
        <TouchableOpacity
            onPress={() => onSelect(item)}
            className={`items-center mx-2 p-2 flex-row ${isSelected ? 'border-b-2 border-white pb-1' : 'pb-3'}`}
        >
            <Image
                source={typeof imageSource === 'string' ? { uri: imageSource } : imageSource}
                className="w-10 h-10 mr-2"
                resizeMode="contain"
            />
            <Text className="text-xs text-center text-white" numberOfLines={1}>
                {gameDisplayNames[item] || item}
            </Text>
        </TouchableOpacity>
    );
};

export default React.memo(GameItem); 