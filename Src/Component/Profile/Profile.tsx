import { View, Text, TouchableOpacity, ScrollView } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import styles from './styles'
import * as AppConstants from '../../helper/AppConstants'

type ProfileProps = {
    navigation: any
}

const Profile = ({ navigation }: ProfileProps) => {
    const menuItems = [
        { id: '1', icon: '📦', title: 'My Orders', subtitle: 'View your order history' },
        { id: '2', icon: '📍', title: 'Delivery Address', subtitle: 'Manage addresses' },
        { id: '3', icon: '💳', title: 'Payment Methods', subtitle: 'Cards & wallets' },
        { id: '4', icon: '🎁', title: 'My Coupons', subtitle: 'Available offers' },
        { id: '5', icon: '❤️', title: 'Wishlist', subtitle: 'Saved items' },
        { id: '6', icon: '📞', title: 'Support', subtitle: 'Help & contact' },
    ]

    return (
        <View style={styles.container}>
            <SafeAreaView edges={['top']} style={styles.safeArea}>
                {/* Profile Header */}
                <View style={styles.header}>
                    <View style={styles.avatarContainer}>
                        <Text style={styles.avatarEmoji}>👤</Text>
                    </View>
                    <Text style={styles.userName}>John Doe</Text>
                    <Text style={styles.userEmail}>john.doe@example.com</Text>
                    <Text style={styles.userPhone}>+91 9876543210</Text>
                </View>
            </SafeAreaView>

            <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
                {/* Menu Items */}
            <View style={styles.menuContainer}>
                {menuItems.map((item) => (
                    <TouchableOpacity
                        key={item.id}
                        style={styles.menuItem}
                        activeOpacity={0.7}
                    >
                        <View style={styles.menuIconContainer}>
                            <Text style={styles.menuIcon}>{item.icon}</Text>
                        </View>
                        <View style={styles.menuInfo}>
                            <Text style={styles.menuTitle}>{item.title}</Text>
                            <Text style={styles.menuSubtitle}>{item.subtitle}</Text>
                        </View>
                        <Text style={styles.menuArrow}>›</Text>
                    </TouchableOpacity>
                ))}
            </View>

                {/* Logout Button */}
                <TouchableOpacity style={styles.logoutButton} activeOpacity={0.8}>
                    <Text style={styles.logoutText}>Logout</Text>
                </TouchableOpacity>
            </ScrollView>
        </View>
    )
}

export default Profile

