import React, { useState, useEffect } from 'react';
import { TouchableOpacity, Text, Image } from 'react-native';
import defaultGameImage from '../../../../assets/icons/game.png';

const gameDisplayNames = {
    'Counter-Strike': 'CS:GO',
    'cs-go': 'CS:GO',
    'kog': 'King of Glory',
    'league-of-legends': 'League of Legends',
    'starcraft-2': 'Starcraft 2',
    'valorant': 'Valorant',
    'cod-mw': 'Call of Duty: MW',
    'dota-2': 'Dota 2',
    'LoL': 'League of Legends',
    'mlbb': 'Mobile Legends',
    'rl': 'Rocket League',

};

const GameItem = ({ item, isSelected, onSelect, gameImagesCache, setGameImagesCache }) => {
    const [imageSource, setImageSource] = useState(defaultGameImage);

    const getGameImage = async (slug) => {
       if (gameImagesCache[slug] && gameImagesCache[slug] !== defaultGameImage) {
            gameImagesCache[slug];
        }

        try {
            const imageUrl = `https://dimaf.edu.andarrr.co.uk/api/upload/${slug.toLowerCase().trim()}.webp`;
            const response = await fetch(imageUrl);
            
            if (response.ok) {
                const contentType = response.headers.get('content-type');
                if (contentType && contentType.includes('image')) {
                    setGameImagesCache(prev => ({
                        ...prev,
                        [slug]: imageUrl
                    }));
                    return imageUrl;
                } else {
                    setGameImagesCache(prev => ({
                        ...prev,
                        [slug]: defaultGameImage
                    }));
                    return defaultGameImage;
                }
            } else {
                setGameImagesCache(prev => ({
                    ...prev,
                    [slug]: defaultGameImage
                }));
                return defaultGameImage;
            }
        } catch (error) {
            console.error(`Error loading image for ${slug}:`, error);
            setGameImagesCache(prev => ({
                ...prev,
                [slug]: defaultGameImage
            }));
            return defaultGameImage;
        }
    };

    useEffect(() => {
        let isMounted = true;
        
        const loadImage = async () => {
            const url = await getGameImage(item);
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