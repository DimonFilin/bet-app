import AsyncStorage from "@react-native-async-storage/async-storage";
export const handleGameSelect = (game, setSelectedGame) => {
    setSelectedGame(game);
};

export const handleMatchPress = (
    matchId,
    index,
    isCalculatorOpen,
    selectedMatchIndex,
    setIsCalculatorOpen,
    setSelectedMatchIndex,
    flatListRef
) => {
    if (isCalculatorOpen && selectedMatchIndex !== index) {
        setIsCalculatorOpen(false);
        setSelectedMatchIndex(null);
        return;
    }

    if (!isCalculatorOpen) {
        setSelectedMatchIndex(index);
        setIsCalculatorOpen(true);
        
        if (flatListRef.current) {
            flatListRef.current.scrollToIndex({
                index,
                animated: true,
                viewPosition: 0
            });
        }
    }
};

export const handleCalculatorClose = (
    setIsCalculatorOpen,
    setSelectedMatchIndex,
    selectedMatchIndex,
    matches
) => {
    setIsCalculatorOpen(false);
    setSelectedMatchIndex(null);
    
    if (selectedMatchIndex !== null && matches[selectedMatchIndex]) {
        const matchId = matches[selectedMatchIndex].id;
        AsyncStorage.removeItem(`bet_calculator_${matchId}`);
    }
}; 