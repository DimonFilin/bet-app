import { View, Text, Image, TouchableOpacity } from 'react-native';

const handlePrevPage = () => {
    if (currentPage > 1) {
        setIsLoading(true);
        loadPage(currentPage - 1);
    }
};

const handleNextPage = () => {
    if (currentPage < totalPages) {
        setIsLoading(true);
        loadPage(currentPage + 1);
    }
};

export default renderPageControls = (position = 'bottom', currentPage, totalPages) => {
    if (position === 'bottom' && currentPage === totalPages) return null;
    if (position === 'top' && currentPage === 1) return null;

    return (
        <View className={`flex-row items-center justify-center py-2 ${position === 'top' ? 'border-b border-gray-700' : 'border-t border-gray-700'}`}>
            <TouchableOpacity 
                onPress={handlePrevPage}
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
                onPress={handleNextPage}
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