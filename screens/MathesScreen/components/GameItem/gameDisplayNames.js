import { fetchGameName } from './gameNameService';

const localGameNames = {
    'Counter-Strike': 'Counter-Strike',
    'cs-go': 'Counter-Strike',
    kog: 'King of Glory',
    'league-of-legends': 'League of Legends',
    'starcraft-2': 'Starcraft 2',
    valorant: 'Valorant',
    'cod-mw': 'Call of Duty: MW',
    'dota-2': 'Dota 2',
    LoL: 'League of Legends',
    mlbb: 'Mobile Legends',
    rl: 'Rocket League',
    'starcraft-brood-war': 'Starcraft Brood War',
    'r6-siege': 'Rainbow Six Siege',
    ow: 'Overwatch',
};

export const getGameDisplayName = async slug => {
    if (localGameNames[slug]) {
        return localGameNames[slug];
    }

    const apiName = await fetchGameName(slug);
    if (apiName) {
        return apiName;
    }

    return slug;
};
