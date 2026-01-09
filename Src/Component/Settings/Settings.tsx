import { View, Text, TouchableOpacity, ScrollView, Switch } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import styles from './styles'
import * as AppConstants from '../../helper/AppConstants'

type SettingsProps = {
    navigation: any
}

const Settings = ({ navigation }: SettingsProps) => {
    const [pushNotifications, setPushNotifications] = useState(true)
    const [emailNotifications, setEmailNotifications] = useState(false)
    const [locationServices, setLocationServices] = useState(true)

    const settingsSections = [
        {
            title: 'Account',
            items: [
                { id: '1', icon: '👤', title: 'Edit Profile', hasArrow: true },
                { id: '2', icon: '🔒', title: 'Change Password', hasArrow: true },
                { id: '3', icon: '📍', title: 'Address Book', hasArrow: true },
            ],
        },
        {
            title: 'Preferences',
            items: [
                { id: '4', icon: '🔔', title: 'Push Notifications', hasSwitch: true, value: pushNotifications, onValueChange: setPushNotifications },
                { id: '5', icon: '📧', title: 'Email Notifications', hasSwitch: true, value: emailNotifications, onValueChange: setEmailNotifications },
                { id: '6', icon: '📍', title: 'Location Services', hasSwitch: true, value: locationServices, onValueChange: setLocationServices },
            ],
        },
        {
            title: 'About',
            items: [
                { id: '7', icon: '📄', title: 'Terms & Conditions', hasArrow: true },
                { id: '8', icon: '🔒', title: 'Privacy Policy', hasArrow: true },
                { id: '9', icon: 'ℹ️', title: 'About Us', hasArrow: true },
                { id: '10', icon: '📞', title: 'Contact Support', hasArrow: true },
            ],
        },
    ]

    return (
        <View style={styles.container}>
            <SafeAreaView edges={['top']} style={styles.safeArea}>
                <View style={styles.header}>
                    <Text style={styles.headerTitle}>Settings</Text>
                </View>
            </SafeAreaView>
            <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
                {settingsSections.map((section, sectionIndex) => (
                <View key={sectionIndex} style={styles.section}>
                    <Text style={styles.sectionTitle}>{section.title}</Text>
                    <View style={styles.sectionContent}>
                        {section.items.map((item) => (
                            <TouchableOpacity
                                key={item.id}
                                style={styles.settingItem}
                                activeOpacity={0.7}
                                disabled={item.hasSwitch}
                            >
                                <View style={styles.settingLeft}>
                                    <View style={styles.settingIconContainer}>
                                        <Text style={styles.settingIcon}>{item.icon}</Text>
                                    </View>
                                    <Text style={styles.settingTitle}>{item.title}</Text>
                                </View>
                                {item.hasSwitch && (
                                    <Switch
                                        value={item.value}
                                        onValueChange={item.onValueChange}
                                        trackColor={{ false: '#E0E0E0', true: '#4CAF50' }}
                                        thumbColor={item.value ? '#2E7D32' : '#F4F3F4'}
                                    />
                                )}
                                {item.hasArrow && (
                                    <Text style={styles.settingArrow}>›</Text>
                                )}
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>
            ))}

            {/* App Version */}
            <View style={styles.versionContainer}>
                <Text style={styles.versionText}>Version 1.0.0</Text>
            </View>
            </ScrollView>
        </View>
    )
}

export default Settings

