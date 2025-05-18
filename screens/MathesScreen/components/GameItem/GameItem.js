import React, { useState, useEffect } from 'react';
import { TouchableOpacity, Image, Dimensions } from 'react-native';
import defaultGameImage from '../../../../assets/icons/game.png';
import { getGameDisplayName } from './gameDisplayNames';
import getGameImage from './getGameImage';
import AdaptiveText from '../../../components/AdaptiveText';
import PropTypes from 'prop-types';

const GameItem = ({
    item,
    isSelected,
    onSelect,
    gameImagesCache = {},
    setGameImagesCache = () => {},
}) => {
    const { width: SCREEN_WIDTH } = Dimensions.get('window');
    const IMAGE_SIZE = SCREEN_WIDTH * 0.085;
    const [imageSource, setImageSource] = useState(defaultGameImage);
    const [gameName, setGameName] = useState(item);

    useEffect(() => {
        let isMounted = true;

        const loadImage = async () => {
            const url = await getGameImage(
                item,
                gameImagesCache,
                defaultGameImage,
                setGameImagesCache
            );
            if (isMounted) {
                setImageSource(url);
            }
        };

        const loadGameName = async () => {
            const name = await getGameDisplayName(item);
            if (isMounted) {
                setGameName(name);
            }
        };

        loadImage();
        loadGameName();

        return () => {
            isMounted = false;
        };
    }, [item]);

    return (
        <TouchableOpacity
            onPress={() => onSelect(item)}
            className={`items-center mx-2 p-2 flex-row  ${isSelected ? 'border-b-[2.5px] border-white pb-1' : 'pb-3'}`}
        >
            <Image
                source={typeof imageSource === 'string' ? { uri: imageSource } : imageSource}
                style={{ width: IMAGE_SIZE, height: IMAGE_SIZE }}
                className="mr-2"
                resizeMode="contain"
            />
            <AdaptiveText
                size="sm"
                className2="text-center font-semibold text-white md:ml-2 "
                numberOfLines={1}
            >
                {gameName}
            </AdaptiveText>
        </TouchableOpacity>
    );
};

GameItem.propTypes = {
    item: PropTypes.string.isRequired,
    isSelected: PropTypes.bool.isRequired,
    onSelect: PropTypes.func.isRequired,
    gameImagesCache: PropTypes.object.isRequired,
    setGameImagesCache: PropTypes.func.isRequired,
};

export default React.memo(GameItem);
