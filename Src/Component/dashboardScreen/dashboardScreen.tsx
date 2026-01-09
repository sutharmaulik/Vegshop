import { View, Text, FlatList, Dimensions } from 'react-native'
import React from 'react'
import styles from './styles'
type dashboardScreen = {
    navigation: any
}
const data = Array.from({ length: 15 }, (_, i) => ({
    id: i.toString(),
    title: `Item ${i + 1}`,
}));

const ITEM_WIDTH = Dimensions.get('window').width / 3 - 16;

const dashboardScreen = ({ navigation }: dashboardScreen) => {
    console.log('data', data);
    return (
        <View style={styles.container}>
            <FlatList
                data={data}
                numColumns={3}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.container}
                renderItem={({ item }) => {
                    console.log('item', item);
                    return (
                        <View>
                            <Text style={styles.itemText}>{item.title}</Text>
                        </View>
                    )
                }}
            />
        </View>
    )
}

export default dashboardScreen