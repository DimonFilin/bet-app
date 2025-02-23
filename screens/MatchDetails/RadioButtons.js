import { View, Text, TouchableOpacity } from 'react-native';
import { RadioButton } from 'react-native-paper';

export default function RadioButtons({ selectedTeam, setSelectedTeam, setError, match }) {
    return (
        <View className="mb-4">
                            <Text className="mb-2 text-gray-700">Select team:</Text>
                            <RadioButton.Group
                                onValueChange={value => {
                                    setSelectedTeam(value);
                                    setError('');
                                }}
                                value={selectedTeam}
                            >
                                <TouchableOpacity
                                    onPress={() => setSelectedTeam(1)}
                                    className="mb-2"
                                >
                                    <View className="flex-row items-center p-3 bg-gray-100 rounded-lg">
                                        <RadioButton.Android
                                         color={selectedTeam === 1 ? '#60A5FA' : '#9CA3AF'}
                                            value={1}
                                            status={selectedTeam === 1 ? 'checked' : 'unchecked'}
                                        />
                                        <Text className={`ml-2 ${selectedTeam === 1 ? 'text-primary' : 'text-gray-800'}`}>{match.teamA}</Text>
                                    </View>
                                </TouchableOpacity>

                                <TouchableOpacity
                                    onPress={() => setSelectedTeam(2)}
                                    className="mb-2"
                                >
                                    <View className="flex-row items-center p-3 bg-gray-100 rounded-lg">
                                        <RadioButton.Android
                                             color={selectedTeam === 2 ? '#60A5FA' : '#9CA3AF'}
                                            value={2}
                                            status={selectedTeam === 2 ? 'checked' : 'unchecked'}
                                        />
                                        <Text className={`ml-2 ${selectedTeam === 2 ? 'text-primary' : 'text-gray-800'}`}>{match.teamB}</Text>
                                    </View>
                                </TouchableOpacity>
                            </RadioButton.Group>
                        </View>
    );
}