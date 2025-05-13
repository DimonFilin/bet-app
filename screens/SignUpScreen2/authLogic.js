import { createUser, checkForUser } from '../../dataConnection/authFunctions';
import { checkInternetConnection } from '../../hooks/useNetworkStatus';

export const validateForm = (formData, confirmPassword, setError, setConfirmPasswordError) => {
    if (!formData.password) {
        setError('Password is required field');
        return false;
    } else if (formData.password.length < 8) {
        setError('Password must be at least 8 characters');
        return false;
    }

    if (!confirmPassword) {
        setConfirmPasswordError('Please confirm your password');
        return false;
    } else if (formData.password !== confirmPassword) {
        setConfirmPasswordError('Passwords do not match');
        return false;
    }

    setError('');
    setConfirmPasswordError('');
    return true;
};

export const handleSignup = async (
    formData,
    confirmPassword,
    setError,
    login,
    navigation,
    setIsLoading
) => {
    if (validateForm(formData, confirmPassword, setError, setError)) {
        const hasInternet = await checkInternetConnection();
        if (!hasInternet) {
            setError(
                'No internet connection. Please, check your internet connection and try again'
            );
            return;
        }
        setIsLoading(true);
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
                navigation.navigate('SignUp3', { fromSignUp2: true });
            }, 100);
        } catch (error) {
            setError(error.message || 'Failed to sign up');
        } finally {
            setIsLoading(false);
        }
    }
};
