import { useAuth } from './AuthContext';
import axios from 'axios';
import { API_URL } from '@env';

export const api = {
    token: null,

    init: (tokenn) => {
        api.token = tokenn;
    },

    get: async (endpoint) => {
        try {
            const response = await fetch(`${API_URL}${endpoint}`, {
                headers: {
                    'Authorization': `Bearer ${api.token}`,
                    //'Content-Type': 'application/json',
                }
            });
            const data = await response.json();
            return data;
        } catch (error) {
            throw error;
        }
    },

    post: async (endpoint, data) => {
        try {
            const response = await fetch(`${API_URL}${endpoint}`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${api.token}`,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data)
            });

            return await response.json();
        } catch (error) {
            console.log(`${API_URL}${endpoint}`);
            throw error;
        }
    },

    put: async (endpoint, data) => {
        try {
            const response = await fetch(`${API_URL}${endpoint}`, {
                method: 'PUT',
                headers: {
                    'Authorization': `Bearer ${api.token}`,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data)
            });

            return await response.json();
        } catch (error) {
            console.log(`${API_URL}${endpoint}`);
            throw error;
        }
    },

    uploadImage: async (userId, image) => {
        try {
            console.log("id" + userId);

            return new Promise((resolve, reject) => {
                const xhr = new XMLHttpRequest();
                const formData = new FormData();

                formData.append('file', {
                    uri: image.uri,
                    type: 'image/jpeg',
                    name: `${userId}.jpg`,
                });
                formData.append('filename', userId);

                xhr.onload = function () {
                    if (xhr.status >= 200 && xhr.status < 300) {
                        try {
                            const response = JSON.parse(xhr.responseText);
                            resolve(response);
                        } catch (e) {
                            resolve(xhr.responseText);
                        }
                    } else {
                        reject(new Error(`HTTP Error: ${xhr.status}`));
                    }
                };

                xhr.onerror = function () {
                    reject(new Error('Network request failed'));
                };

                xhr.open('POST', `${API_URL}/upload`);
                xhr.setRequestHeader('Accept', 'application/json');
                xhr.send(formData);
            });
        } catch (error) {
            console.error('Error:', error);
            throw error;
        }
    },

    uploadImageWithFetch: async (userId, image) => {
        try {
            const formData = new FormData();

            formData.append('file', {
                uri: image.uri,
                type: 'image/jpeg',
                name: `${userId}.jpg`,
            });
            formData.append('filename', userId);

            const response = await fetch(`${API_URL}/upload`, {
                method: 'POST',
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'multipart/form-data',
                },
                body: formData,
                mode: 'cors',
                credentials: 'omit',
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            console.error('Error fetch:', error);
            throw error;
        }
    },

    getImage: async (userId) => {
        try {
            const timestamp = new Date().getTime();
            const imageUrl = `${API_URL}/upload/${userId}.webp?t=${timestamp}`;
            return imageUrl;
        } catch (error) {
            console.error('ОError:', error);
            throw error;
        }
    },

    checkImageExists: async (userId) => {
        try {
            const timestamp = new Date().getTime();
            const imageUrl = `${API_URL}/upload/${userId}.webp?t=${timestamp}`;
            const response = await fetch(imageUrl, { method: 'HEAD' });
            return response.ok;
        } catch (error) {
            console.error('Error:', error);
            return false;
        }
    },

    checkServerAvailability: async () => {
        try {
            console.log(API_URL + '/upload');
            const response = await fetch(API_URL + 'upload', {
                method: 'OPTIONS',
                headers: {
                    'Accept': 'application/json',
                }
            });
            return response.ok;
        } catch (error) {
            console.error('Error:', error);
            return false;
        }
    },
    updateName: async (userId, newName) => {
        try {
            const response = await fetch(`${API_URL}/user/user/${userId}/change-name`, {
                method: 'PUT',
                headers: {
                    'Authorization': `Bearer ${api.token}`,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({

                    "id": userId,
                    "name": newName

                })
            });

            return await response.json();
        } catch (error) {
            console.log(`${API_URL}/change-name`);
            throw error;
        }
    },
    updateUserData: async (user, updateUser) => {
        try {
            const response = await fetch(`${API_URL}/auth/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    email:user.email,
                    password: user.password
                })
            });
            const data = await response.json();
            console.log("Data");
            console.log(data);
            updateUser({...data.user, password: user.password});

            //updateUser()
        } catch (error) {
            console.error('ОError:', error);
            throw error;
        }
    },
};