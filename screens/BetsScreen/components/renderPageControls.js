import { View, Text, Image, TouchableOpacity } from 'react-native';
import React from 'react';
import PropTypes from 'prop-types';

const handlePrevPage = (currentPage, setIsLoading, loadPage) => {
    if (currentPage > 1) {
        setIsLoading(true);
        loadPage(currentPage - 1);
    }
};

const handleNextPage = (totalPages, currentPage, setIsLoading, loadPage) => {
    if (currentPage < totalPages) {
        setIsLoading(true);
        loadPage(currentPage + 1);
    }
};

const renderPageControls = (position, currentPage, totalPages, setIsLoading, loadPage) => {
    if (position === 'bottom' && currentPage === totalPages) return null;
    if (position === 'top' && currentPage === 1) return null;

    return (
        <View
            className={`flex-row items-center justify-center py-2 ${position === 'top' ? 'border-b border-gray-700' : 'border-t border-gray-700'}`}
        >
            <TouchableOpacity
                onPress={() => handlePrevPage(currentPage, setIsLoading, loadPage)}
                disabled={currentPage === 1}
                className={`p-2 ${currentPage === 1 ? 'opacity-50' : ''}`}
            >
                <Image
                    source={require('../../../assets/icons/back.png')}
                    className={`w-6 h-6 '}`}
                />
            </TouchableOpacity>
            <Text className="mx-4 text-white">
                Page {currentPage} of {totalPages}
            </Text>
            <TouchableOpacity
                onPress={() => handleNextPage(totalPages, currentPage, setIsLoading, loadPage)}
                disabled={currentPage === totalPages}
                className={`p-2 ${currentPage === totalPages ? 'opacity-50' : ''}`}
            >
                <Image
                    source={require('../../../assets/icons/back.png')}
                    className={`w-6 h-6 rotate-[180deg] bg-orange-200'}`}
                />
            </TouchableOpacity>
        </View>
    );
};

renderPageControls.propTypes = {
    position: PropTypes.string,
    currentPage: PropTypes.number.isRequired,
    totalPages: PropTypes.number.isRequired,
    setIsLoading: PropTypes.func.isRequired,
    loadPage: PropTypes.func.isRequired,
};

renderPageControls.defaultProps = {
    position: 'bottom',
};

export default renderPageControls;
