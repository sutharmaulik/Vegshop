import { View, Text, FlatList, TouchableOpacity, Image, ScrollView } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import styles from './styles'
import * as AppConstants from '../../helper/AppConstants'

type DashboardProps = {
    navigation: any
}

// Sample vegetable data
const vegItems = [
    { id: '1', name: 'Tomato', price: '₹50/kg', emoji: '🍅', description: 'Fresh red tomatoes', category: 'Vegetables', stock: 'In Stock' },
    { id: '2', name: 'Carrot', price: '₹40/kg', emoji: '🥕', description: 'Organic carrots', category: 'Vegetables', stock: 'In Stock' },
    { id: '3', name: 'Broccoli', price: '₹80/kg', emoji: '🥦', description: 'Fresh broccoli', category: 'Vegetables', stock: 'In Stock' },
    { id: '4', name: 'Potato', price: '₹30/kg', emoji: '🥔', description: 'Premium potatoes', category: 'Vegetables', stock: 'In Stock' },
    { id: '5', name: 'Onion', price: '₹35/kg', emoji: '🧅', description: 'Fresh onions', category: 'Vegetables', stock: 'In Stock' },
    { id: '6', name: 'Bell Pepper', price: '₹60/kg', emoji: '🫑', description: 'Colorful bell peppers', category: 'Vegetables', stock: 'In Stock' },
    { id: '7', name: 'Cucumber', price: '₹25/kg', emoji: '🥒', description: 'Fresh cucumbers', category: 'Vegetables', stock: 'In Stock' },
    { id: '8', name: 'Spinach', price: '₹20/bunch', emoji: '🥬', description: 'Organic spinach', category: 'Leafy', stock: 'In Stock' },
    { id: '9', name: 'Cabbage', price: '₹30/kg', emoji: '🥬', description: 'Fresh cabbage', category: 'Vegetables', stock: 'In Stock' },
    { id: '10', name: 'Cauliflower', price: '₹45/kg', emoji: '🥦', description: 'Fresh cauliflower', category: 'Vegetables', stock: 'In Stock' },
    { id: '11', name: 'Beetroot', price: '₹40/kg', emoji: '🫒', description: 'Organic beetroot', category: 'Vegetables', stock: 'In Stock' },
    { id: '12', name: 'Radish', price: '₹35/kg', emoji: '🥕', description: 'Fresh radish', category: 'Vegetables', stock: 'In Stock' },
]

const Dashboard = ({ navigation }: DashboardProps) => {
    const renderVegItem = ({ item }: any) => {
        return (
            <TouchableOpacity
                style={styles.vegCard}
                onPress={() => navigation.navigate('VegDetail', { item })}
                activeOpacity={0.8}
            >
                <View style={styles.vegImageContainer}>
                    <Text style={styles.vegEmoji}>{item.emoji}</Text>
                </View>
                <View style={styles.vegInfo}>
                    <Text style={styles.vegName}>{item.name}</Text>
                    <Text style={styles.vegPrice}>{item.price}</Text>
                    <Text style={styles.vegStock}>{item.stock}</Text>
                </View>
            </TouchableOpacity>
        )
    }

    return (
        <View style={styles.container}>
            <SafeAreaView edges={['top']} style={styles.safeArea}>
                {/* Header */}
                <View style={styles.header}>
                    <View style={styles.headerLeft}>
                        <Text style={styles.greeting}>Good Morning! 👋</Text>
                        <Text style={styles.headerTitle}>Fresh Vegetables</Text>
                    </View>
                    <TouchableOpacity style={styles.cartButton} activeOpacity={0.7}>
                        <Text style={styles.cartIcon}>🛒</Text>
                        <View style={styles.cartBadge}>
                            <Text style={styles.cartBadgeText}>3</Text>
                        </View>
                    </TouchableOpacity>
                </View>
            </SafeAreaView>

            {/* Categories */}
            <View style={styles.categoriesWrapper}>
                <ScrollView 
                    horizontal 
                    showsHorizontalScrollIndicator={false}
                    style={styles.categoriesContainer}
                    contentContainerStyle={styles.categoriesContent}
                >
                    <TouchableOpacity 
                        style={[styles.categoryChip, styles.categoryChipActive]}
                        activeOpacity={0.7}
                    >
                        <Text style={[styles.categoryText, styles.categoryTextActive]}>All</Text>
                    </TouchableOpacity>
                    <TouchableOpacity 
                        style={styles.categoryChip}
                        activeOpacity={0.7}
                    >
                        <Text style={styles.categoryText}>Vegetables</Text>
                    </TouchableOpacity>
                    <TouchableOpacity 
                        style={styles.categoryChip}
                        activeOpacity={0.7}
                    >
                        <Text style={styles.categoryText}>Leafy</Text>
                    </TouchableOpacity>
                    <TouchableOpacity 
                        style={styles.categoryChip}
                        activeOpacity={0.7}
                    >
                        <Text style={styles.categoryText}>Organic</Text>
                    </TouchableOpacity>
                </ScrollView>
            </View>

            {/* Veg Items List */}
            <FlatList
                data={vegItems}
                renderItem={renderVegItem}
                keyExtractor={(item) => item.id}
                numColumns={2}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
                columnWrapperStyle={styles.row}
            />
        </View>
    )
}

export default Dashboard

