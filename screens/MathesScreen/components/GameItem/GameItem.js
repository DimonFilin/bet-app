import React, { useState, useEffect } from 'react';
import { TouchableOpacity, Text, Image } from 'react-native';
import defaultGameImage from '../../../../assets/icons/game.png';
import { gameDisplayNames } from './gameDisplayNames';
import getGameImage from './getGameImage';

const GameItem = ({ item, isSelected, onSelect, gameImagesCache, setGameImagesCache }) => {
    const [imageSource, setImageSource] = useState(defaultGameImage);
    
    useEffect(() => {
        let isMounted = true;
        
        const loadImage = async () => {
            const url = await getGameImage(item, gameImagesCache, defaultGameImage, setGameImagesCache);
            if (isMounted) {
                setImageSource(url);
            }
        };

        loadImage();

        return () => {
            isMounted = false;
        };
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