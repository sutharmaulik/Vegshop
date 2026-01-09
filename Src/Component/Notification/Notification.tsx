import { View, Text, TouchableOpacity, FlatList, ScrollView } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import styles from './styles'
import * as AppConstants from '../../helper/AppConstants'

type NotificationProps = {
    navigation: any
}

const Notification = ({ navigation }: NotificationProps) => {
    const [notifications] = useState([
        {
            id: '1',
            type: 'order',
            title: 'Order Delivered',
            message: 'Your order #12345 has been delivered successfully',
            time: '2 hours ago',
            read: false,
            icon: '✅',
        },
        {
            id: '2',
            type: 'offer',
            title: 'Special Offer',
            message: 'Get 20% off on all vegetables today!',
            time: '5 hours ago',
            read: false,
            icon: '🎉',
        },
        {
            id: '3',
            type: 'order',
            title: 'Order Shipped',
            message: 'Your order #12344 is on the way',
            time: '1 day ago',
            read: true,
            icon: '🚚',
        },
        {
            id: '4',
            type: 'promotion',
            title: 'New Arrivals',
            message: 'Check out our fresh organic vegetables',
            time: '2 days ago',
            read: true,
            icon: '🥬',
        },
        {
            id: '5',
            type: 'order',
            title: 'Order Confirmed',
            message: 'Your order #12343 has been confirmed',
            time: '3 days ago',
            read: true,
            icon: '✓',
        },
    ])

    const renderNotification = ({ item }: any) => {
        return (
            <TouchableOpacity
                style={[styles.notificationItem, item.read && styles.notificationRead]}
                activeOpacity={0.7}
            >
                <View style={styles.notificationIconContainer}>
                    <Text style={styles.notificationIcon}>{item.icon}</Text>
                </View>
                <View style={styles.notificationContent}>
                    <Text style={styles.notificationTitle}>{item.title}</Text>
                    <Text style={styles.notificationMessage}>{item.message}</Text>
                    <Text style={styles.notificationTime}>{item.time}</Text>
                </View>
                {!item.read && <View style={styles.unreadDot} />}
            </TouchableOpacity>
        )
    }

    return (
        <View style={styles.container}>
            <SafeAreaView edges={['top']} style={styles.safeArea}>
                {/* Header */}
                <View style={styles.header}>
                    <Text style={styles.headerTitle}>Notifications</Text>
                    <TouchableOpacity>
                        <Text style={styles.markAllRead}>Mark all as read</Text>
                    </TouchableOpacity>
                </View>
            </SafeAreaView>

            {/* Notifications List */}
            <FlatList
                data={notifications}
                renderItem={renderNotification}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
            />
        </View>
    )
}

export default Notification

