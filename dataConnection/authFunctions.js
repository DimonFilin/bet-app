import { API_URL } from '@env';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { checkInternetConnection } from '../hooks/useNetworkStatus';

export const checkForUser = async (email, password) => {
    try {
        const response = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                email: email,
                password: password,
            }),
        });
        return response;
    } catch (error) {
        console.error('Error checking user:', error);
        throw error;
    }
};

export const checkEmail = async email => {
    const lowercaseEmail = email.toString().toLowerCase();

    try {
        const response = await fetch(`${API_URL}/user/check-email`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                email: lowercaseEmail,
            }),
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error checking email:', error);
        throw error;
    }
};

export const validateEmail = (email, setError) => {
    if (!email) {
        setError('Email is required field');
        return false;
    } else if (email.length > 50) {
        setError('Email cant be more than 50 characters');
        return false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setError('Wrong email format');
        return false;
    }

    setError('');
    return true;
};

export const checkAuth = async (
    isAuthenticated,
    user,
    loadStoredData,
    login,
    isRegistrationComplete,
    navigation,
    setError
) => {
    await loadStoredData();
    setTimeout(async () => {
        if (isAuthenticated && user && user.email && user.password) {
            try {
                const response2 = await checkForUser(user.email, user.password);
                const data = await response2.json();

                if (!response2.ok) {
                    if (response2.status === 401) {
                        setError(data.message || 'Wrong email or password');
                    } else {
                        setError('Something went wrong');
                    }
                    return;
                }

                login({ ...data.user, password: user.password }, data.access_token);

                if (isRegistrationComplete) {
                    navigation.replace('Matches');
                } else {
                    navigation.replace('SignUp3');
                }
            } catch (error) {
                console.error('Error during auto login:', error);
            }
        }
    }, 1000);
};

export const handleSignup = async (formData, setError, setMessage, setIsLoading, navigation) => {
    if (validateEmail(formData.email, setError)) {
        setIsLoading(true);
        const hasInternet = await checkInternetConnection();
        if (!hasInternet) {
            setError(
                'No internet connection. Please, check your internet connection and try again'
            );
            setIsLoading(false);
            return;
        }
        try {
            setIsLoading(true);
            const data = await checkEmail(formData.email);

            switch (data.status) {
                case 'available':
                    await AsyncStorage.setItem(
                        'email',
                        JSON.stringify(formData.email.toLowerCase())
                    );
                    navigation.navigate('SignUp2');
                    break;
                case 'deleted':
                    setError(data.message || 'This account was deleted');
                    break;
                case 'taken':
                    await AsyncStorage.setItem(
                        'email',
                        JSON.stringify(formData.email.toLowerCase())
                    );
                    navigation.navigate('Login');
                    break;
                default:
                    setError('Unknown status');
            }
        } catch (error) {
            setMessage('Something went wrong. Try to input email again');
            setError('Network error occurred' + API_URL + formData.email);
        } finally {
            setIsLoading(false);
        }
    }
};

export const createUser = async (email, password) => {
    try {
        const response = await fetch(`${API_URL}/user/createuser`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                email,
                password,
                name: 'noname',
            }),
        });
        const data = await response.json();
        return data;
    } catch (error) {
        throw new Error('Failed to create user');
    }
};

export const validatePassword = (password, confirmPassword, setError, setConfirmPasswordError) => {
    if (!password) {
        setError('Password is required');
        return false;
    }
    if (password.length < 6) {
        setError('Password must be at least 6 characters long');
        return false;
    }
    if (password !== confirmPassword) {
        setConfirmPasswordError('Passwords do not match');
        return false;
    }
    return true;
};

export const handleSignup2 = async (
    formData,
    confirmPassword,
    setError,
    setConfirmPasswordError,
    login,
    navigation
) => {
    if (!validatePassword(formData.password, confirmPassword, setError, setConfirmPasswordError)) {
        return;
    }
    const hasInternet = await checkInternetConnection();
    if (!hasInternet) {
        setError('No internet connection. Please, check your internet connection and try again');
        return;
    }

    try {
        await createUser(formData.email, formData.password);
        const response2 = await checkForUser(formData.email, formData.password);
        const data = await response2.json();

        if (!response2.ok) {
            if (response2.status === 401) {
                setError(data.message || 'Wrong email or password');
            } else {
                setError('Something went wrong');
            }
            return;
        }

        login({ ...data.user, password: formData.password }, data.access_token);

        setTimeout(() => {
            navigation.navigate('SignUp3');
        }, 100);
    } catch (error) {
        console.error(error.message);
        setError('Something went wrong. Try to input password again');
    }
};
