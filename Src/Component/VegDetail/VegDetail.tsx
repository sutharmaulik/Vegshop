import { View, Text, TouchableOpacity, ScrollView, Image } from 'react-native'
import React, { useState } from 'react'
import styles from './styles'
import * as AppConstants from '../../helper/AppConstants'

type VegDetailProps = {
    navigation: any
    route: any
}

const VegDetail = ({ navigation, route }: VegDetailProps) => {
    const { item } = route.params || {}
    const [quantity, setQuantity] = useState(1)

    const increaseQuantity = () => {
        setQuantity(quantity + 1)
    }

    const decreaseQuantity = () => {
        if (quantity > 1) {
            setQuantity(quantity - 1)
        }
    }

    return (
        <View style={styles.container}>
            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Header Image */}
                <View style={styles.imageContainer}>
                    <Text style={styles.vegEmoji}>{item?.emoji || '🥬'}</Text>
                    <TouchableOpacity
                        style={styles.backButton}
                        onPress={() => navigation.goBack()}
                    >
                        <Text style={styles.backIcon}>←</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.favoriteButton}>
                        <Text style={styles.favoriteIcon}>❤️</Text>
                    </TouchableOpacity>
                </View>

                {/* Content */}
                <View style={styles.content}>
                    {/* Title Section */}
                    <View style={styles.titleSection}>
                        <Text style={styles.vegName}>{item?.name || 'Vegetable'}</Text>
                        <Text style={styles.vegCategory}>{item?.category || 'Vegetables'}</Text>
                    </View>

                    {/* Price Section */}
                    <View style={styles.priceSection}>
                        <Text style={styles.price}>{item?.price || '₹50/kg'}</Text>
                        <View style={styles.stockContainer}>
                            <View style={styles.stockDot} />
                            <Text style={styles.stockText}>{item?.stock || 'In Stock'}</Text>
                        </View>
                    </View>

                    {/* Description */}
                    <View style={styles.descriptionSection}>
                        <Text style={styles.sectionTitle}>Description</Text>
                        <Text style={styles.description}>
                            {item?.description || 'Fresh, organic vegetables sourced directly from local farms. Rich in nutrients and vitamins, perfect for your daily meals.'}
                        </Text>
                    </View>

                    {/* Benefits */}
                    <View style={styles.benefitsSection}>
                        <Text style={styles.sectionTitle}>Benefits</Text>
                        <View style={styles.benefitsList}>
                            <View style={styles.benefitItem}>
                                <Text style={styles.benefitIcon}>✓</Text>
                                <Text style={styles.benefitText}>100% Organic</Text>
                            </View>
                            <View style={styles.benefitItem}>
                                <Text style={styles.benefitIcon}>✓</Text>
                                <Text style={styles.benefitText}>Farm Fresh</Text>
                            </View>
                            <View style={styles.benefitItem}>
                                <Text style={styles.benefitIcon}>✓</Text>
                                <Text style={styles.benefitText}>Rich in Nutrients</Text>
                            </View>
                            <View style={styles.benefitItem}>
                                <Text style={styles.benefitIcon}>✓</Text>
                                <Text style={styles.benefitText}>No Pesticides</Text>
                            </View>
                        </View>
                    </View>

                    {/* Quantity Selector */}
                    <View style={styles.quantitySection}>
                        <Text style={styles.sectionTitle}>Quantity</Text>
                        <View style={styles.quantityContainer}>
                            <TouchableOpacity
                                style={styles.quantityButton}
                                onPress={decreaseQuantity}
                            >
                                <Text style={styles.quantityButtonText}>-</Text>
                            </TouchableOpacity>
                            <Text style={styles.quantityText}>{quantity}</Text>
                            <TouchableOpacity
                                style={styles.quantityButton}
                                onPress={increaseQuantity}
                            >
                                <Text style={styles.quantityButtonText}>+</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </ScrollView>

            {/* Bottom Action Bar */}
            <View style={styles.bottomBar}>
                <View style={styles.totalSection}>
                    <Text style={styles.totalLabel}>Total</Text>
                    <Text style={styles.totalPrice}>₹{parseInt(item?.price?.replace(/[^0-9]/g, '') || '50') * quantity}</Text>
                </View>
                <TouchableOpacity style={styles.addToCartButton} activeOpacity={0.8}>
                    <Text style={styles.addToCartText}>Add to Cart</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}

export default VegDetail

