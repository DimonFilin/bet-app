import React, { createContext, useContext, useState, useCallback } from 'react';
import { View } from 'react-native';
import PropTypes from 'prop-types';
import Notification from '../screens/components/Notification';

const NotificationContext = createContext();
let showNotificationGlobal = null;

export const NotificationProvider = ({ children }) => {
    const [notifications, setNotifications] = useState([]);

    const showNotification = useCallback(({ title, message, type = 'success', icon }) => {
        const id = Date.now();
        setNotifications(prev => {
            return [...prev, { id, title, message, type, icon }];
        });
    }, []);

    showNotificationGlobal = showNotification;

    const removeNotification = useCallback((id) => {
        setNotifications(prev => {
            const newNotifications = prev.filter(notification => notification.id !== id);
            return newNotifications;
        });
    }, []);

    return (
        <NotificationContext.Provider value={{ showNotification }}>
            {children}
            <View style={{ position: 'absolute', top: 0, left: 0, right: 0, zIndex: 9999 }}>
                {notifications.map((notification, index) => (
                    <Notification
                        key={notification.id}
                        {...notification}
                        onClose={() => removeNotification(notification.id)}
                        style={{ top: index * 80 }}
                    />
                ))}
            </View>
        </NotificationContext.Provider>
    );
};

NotificationProvider.propTypes = {
    children: PropTypes.node.isRequired
};

export const showNotification = (params) => {
    if (showNotificationGlobal) {
        showNotificationGlobal(params);
    } else {
        console.error('NotificationProvider not initialized');
    }
};

export const useNotification = () => {
    const context = useContext(NotificationContext);
    if (!context) {
        console.error('useNotification must be used within a NotificationProvider');
        throw new Error('useNotification must be used within a NotificationProvider');
    }
    return context;
}; 