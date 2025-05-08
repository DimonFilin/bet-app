import { PANDASCORE_TOKEN } from '@env';
import { getCachedImage, setCachedImage } from './teamImageCache';

export const fetchTeamImage = async (teamId, teamName) => {
    if (!teamId) {
        return null;
    }

    const cachedImage = getCachedImage(teamId);
    if (cachedImage) {
        return cachedImage;
    }

    try {
        const response = await fetch(`https://api.pandascore.co/teams/${teamId}`, {
            headers: {
                Authorization: `Bearer ${PANDASCORE_TOKEN}`,
            },
        });

        if (response.ok) {
            const data = await response.json();
            if (data.image_url) {
                setCachedImage(teamId, data.image_url);
                return data.image_url;
            } else {
                console.warn(`Image of team ${teamName} (ID: ${teamId}) not found in API`);
                return null;
            }
        } else {
            console.warn(
                `Error loading image of team ${teamName} (ID: ${teamId}): ${response.status}`
            );
            return null;
        }
    } catch (error) {
        console.warn(`Error loading image of team ${teamName} (ID: ${teamId}):`, error);
        return null;
    }
};
