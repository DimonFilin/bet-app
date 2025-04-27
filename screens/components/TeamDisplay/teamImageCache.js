import AsyncStorage from '@react-native-async-storage/async-storage';

const CACHE_KEY = '@team_images_cache';
const CACHE_TTL = 7 * 24 * 60 * 60 * 1000;
const MAX_CACHE_SIZE = 100;

const memoryCache = new Map();

export const loadCache = async () => {
    try {
        const cachedData = await AsyncStorage.getItem(CACHE_KEY);
        if (cachedData) {
            const { data, timestamp } = JSON.parse(cachedData);
            if (Date.now() - timestamp < CACHE_TTL) {
                Object.entries(data).forEach(([id, url]) => {
                    memoryCache.set(id, url);
                });
            } else {
                await AsyncStorage.removeItem(CACHE_KEY);
                memoryCache.clear();
            }
        }
    } catch (error) {
        console.warn('Error loading image cache:', error);
    }
};

export const saveCache = async () => {
    try {
        const cacheData = {
            data: Object.fromEntries(memoryCache),
            timestamp: Date.now()
        };
        await AsyncStorage.setItem(CACHE_KEY, JSON.stringify(cacheData));
    } catch (error) {
        console.warn('Error saving image cache:', error);
    }
};

export const cleanupCache = () => {
    if (memoryCache.size > MAX_CACHE_SIZE) {
        const entries = Array.from(memoryCache.entries());
        const toRemove = entries.slice(0, entries.length - MAX_CACHE_SIZE);
        toRemove.forEach(([key]) => memoryCache.delete(key));
        saveCache();
    }
};

export const getCachedImage = (teamId) => {
    return memoryCache.get(teamId);
};

export const setCachedImage = (teamId, imageUrl) => {
    memoryCache.set(teamId, imageUrl);
    cleanupCache();
    saveCache();
}; 