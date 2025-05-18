import { PANDASCORE_TOKEN } from '@env';

const gameNameCache = new Map();

const setCachedName = (slug, name) => {
    gameNameCache.set(slug, name);
};

const getCachedName = slug => {
    return gameNameCache.get(slug);
};

export const fetchGameName = async slug => {
    const cachedName = getCachedName(slug);
    if (cachedName) {
        return cachedName;
    }

    try {
        const response = await fetch(`https://api.pandascore.co/videogames/${slug}`, {
            headers: {
                Authorization: `Bearer ${PANDASCORE_TOKEN}`,
            },
        });

        if (response.ok) {
            const data = await response.json();
            if (data.name) {
                setCachedName(slug, data.name);
                return data.name;
            } else {
                console.warn(`Name for game ${slug} not found in API`);
                return null;
            }
        } else {
            console.warn(`Error loading game name for ${slug}: ${response.status}`);
            return null;
        }
    } catch (error) {
        console.error(`Error fetching game name for ${slug}:`, error);
        return null;
    }
};
