import { API_URL } from '@env';

export const validateEmail = (email, setError) => {
    if (!email) {
        setError('Email is required');
        return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setError('Invalid email format');
        return false;
    }
    return true;
};

export const handleResetPassword = async (email, setError, setSuccessMessage, setIsLoading, navigation) => {
    if (!validateEmail(email, setError)) return;

    try {
        setIsLoading(true);

        const response = await fetch(`${API_URL}/auth/forgot-password`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email })
        });

        const data = await response.json();

        if (response.ok) {
            console.log('response.ok');
            setIsLoading(false);
            setSuccessMessage('Check your email to reset password');
            setTimeout(() => {
                navigation.navigate('SignUp1');
            }, 3000);
        } else {
            setError(data.message || 'Something went wrong');
        }

    } catch (error) {
        setError('Network error');
    } finally {
        setIsLoading(false);
    }
}; 