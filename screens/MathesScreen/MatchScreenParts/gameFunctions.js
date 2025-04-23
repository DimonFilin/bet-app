import { api } from '../../../dataConnection/apiRequests';
import defaultGameImage from '../../../assets/icons/game.png';


const gameImages = {
    'default': defaultGameImage,
};

export const fetchGames = async (setGames, setSelectedGame, selectedGame) => {
    try {
        const response = await api.get('/match/active-sport-types');
        
        if (Array.isArray(response)) {
            setGames(response);

            if (response.length > 0 && !selectedGame) {
                setSelectedGame(response[0]);
            }
        } else {
            console.error('Response is not an array:', response);
            setGames([]);
        }
    } catch (error) {
        console.error('Error fetching games:', error);
        setGames([]);
    }
};

export const preloadGameImages = async (gameSlugs, setGameImagesCache) => {
    const imagePromises = gameSlugs.map(async (slug) => {
        try {
            const imageUrl = `https://dimaf.edu.andarrr.co.uk/api/upload/${slug}.webp`;
            const response = await fetch(imageUrl);
            
            if (response.ok) {
                setGameImagesCache(prev => ({
                    ...prev,
                    [slug]: imageUrl
                }));
            } else {
                setGameImagesCache(prev => ({
                    ...prev,
                    [slug]: gameImages.default
                }));
            }
        } catch (error) {
            console.error(`Error in getting image ${slug}:`, error);
            setGameImagesCache(prev => ({
                ...prev,
                [slug]: gameImages.default
            }));
        }
    });

    await Promise.all(imagePromises);
}; 