import { View, Text, TextInput, TouchableOpacity, FlatList, ScrollView } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import styles from './styles'
import * as AppConstants from '../../helper/AppConstants'

type SearchProps = {
    navigation: any
}

const Search = ({ navigation }: SearchProps) => {
    const [searchQuery, setSearchQuery] = useState('')
    
    const recentSearches = ['Tomato', 'Carrot', 'Broccoli', 'Spinach']
    const popularItems = [
        { id: '1', name: 'Tomato', price: '₹50/kg', emoji: '🍅' },
        { id: '2', name: 'Carrot', price: '₹40/kg', emoji: '🥕' },
        { id: '3', name: 'Broccoli', price: '₹80/kg', emoji: '🥦' },
        { id: '4', name: 'Spinach', price: '₹20/bunch', emoji: '🥬' },
    ]

    const renderPopularItem = ({ item }: any) => {
        return (
            <TouchableOpacity
                style={styles.popularItem}
                onPress={() => navigation.navigate('VegDetail', { item })}
            >
                <Text style={styles.popularEmoji}>{item.emoji}</Text>
                <View style={styles.popularInfo}>
                    <Text style={styles.popularName}>{item.name}</Text>
                    <Text style={styles.popularPrice}>{item.price}</Text>
                </View>
            </TouchableOpacity>
        )
    }

    return (
        <View style={styles.container}>
            <SafeAreaView edges={['top']} style={styles.safeArea}>
                {/* Search Header */}
                <View style={styles.searchHeader}>
                    <View style={styles.searchContainer}>
                        <Text style={styles.searchIcon}>🔍</Text>
                        <TextInput
                            style={styles.searchInput}
                            placeholder="Search vegetables..."
                            placeholderTextColor={AppConstants.colorConst.gray}
                            value={searchQuery}
                            onChangeText={setSearchQuery}
                            autoFocus={false}
                        />
                        {searchQuery.length > 0 && (
                            <TouchableOpacity onPress={() => setSearchQuery('')}>
                                <Text style={styles.clearIcon}>✕</Text>
                            </TouchableOpacity>
                        )}
                    </View>
                </View>
            </SafeAreaView>

            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                {searchQuery.length === 0 ? (
                    <>
                        {/* Recent Searches */}
                        <View style={styles.section}>
                            <Text style={styles.sectionTitle}>Recent Searches</Text>
                            <View style={styles.recentContainer}>
                                {recentSearches.map((item, index) => (
                                    <TouchableOpacity
                                        key={index}
                                        style={styles.recentChip}
                                        onPress={() => setSearchQuery(item)}
                                    >
                                        <Text style={styles.recentText}>{item}</Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </View>

                        {/* Popular Items */}
                        <View style={styles.section}>
                            <Text style={styles.sectionTitle}>Popular Items</Text>
                            <FlatList
                                data={popularItems}
                                renderItem={renderPopularItem}
                                keyExtractor={(item) => item.id}
                                scrollEnabled={false}
                            />
                        </View>
                    </>
                ) : (
                    <View style={styles.resultsContainer}>
                        <Text style={styles.resultsText}>Search results for "{searchQuery}"</Text>
                        {/* Add search results here */}
                    </View>
                )}
            </ScrollView>
        </View>
    )
}

export default Search

