import { API_URL } from '@env';
import { checkInternetConnection } from '../../hooks/useNetworkStatus';
export const validateForm = password => {
    if (!password) {
        return { isValid: false, error: 'Password is required field' };
    }
    return { isValid: true, error: '' };
};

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
        console.error('Error during login request:', error);
        throw error;
    }
};

export const handleSignup = async (formData, login, navigation, setError, setIsLoading) => {
    const hasInternet = await checkInternetConnection();
    if (!hasInternet) {
        setError('No internet connection. Please, check your internet connection and try again');
        return;
    }
    const { isValid, error } = validateForm(formData.password);
    if (!isValid) {
        setError(error);
        return;
    }
    try {
        setIsLoading(true);
        const response = await checkForUser(formData.email, formData.password);
        const data = await response.json();

        if (!response.ok) {
            if (response.status === 401) {
                setError('Wrong email or password');
            } else {
                setError('Something went wrong');
            }
            setIsLoading(false);
            return;
        }

        await login({ ...data.user, password: formData.password }, data.access_token);

        if (data.user.name == 'noname') {
            navigation.reset({
                index: 0,
                routes: [{ name: 'SignUp3' }],
            });
        } else {
            navigation.reset({
                index: 0,
                routes: [{ name: 'Matches' }],
            });
        }
    } catch (error) {
        console.error('Error during login:', error);
        setError('Something went wrong. Try to input password again');
        setIsLoading(false);
    }
};
