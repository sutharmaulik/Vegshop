import { StyleSheet } from 'react-native';
import * as AppConstants from '../../helper/AppConstants';

export default StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8F9FA',
    },
    safeArea: {
        backgroundColor: '#FFFFFF',
    },
    scrollView: {
        flex: 1,
    },
    header: {
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        paddingTop: AppConstants.getDeviceHeight(3),
        paddingBottom: AppConstants.getDeviceHeight(3),
        marginBottom: AppConstants.getDeviceHeight(2),
    },
    avatarContainer: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: '#E8F5E9',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: AppConstants.getDeviceHeight(2),
    },
    avatarEmoji: {
        fontSize: 50,
    },
    userName: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#1A1A1A',
        marginBottom: AppConstants.getDeviceHeight(0.5),
    },
    userEmail: {
        fontSize: 14,
        color: '#666',
        marginBottom: AppConstants.getDeviceHeight(0.3),
    },
    userPhone: {
        fontSize: 14,
        color: '#666',
    },
    menuContainer: {
        backgroundColor: '#FFFFFF',
        marginBottom: AppConstants.getDeviceHeight(2),
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: AppConstants.getDeviceWidth(5),
        borderBottomWidth: 1,
        borderBottomColor: '#F0F0F0',
    },
    menuIconContainer: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: '#F0F7F0',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: AppConstants.getDeviceWidth(4),
    },
    menuIcon: {
        fontSize: 24,
    },
    menuInfo: {
        flex: 1,
    },
    menuTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#1A1A1A',
        marginBottom: AppConstants.getDeviceHeight(0.3),
    },
    menuSubtitle: {
        fontSize: 14,
        color: '#666',
    },
    menuArrow: {
        fontSize: 24,
        color: '#999',
    },
    logoutButton: {
        backgroundColor: '#FF4444',
        marginHorizontal: AppConstants.getDeviceWidth(5),
        marginBottom: AppConstants.getDeviceHeight(5),
        paddingVertical: AppConstants.getDeviceHeight(2),
        borderRadius: 12,
        alignItems: 'center',
    },
    logoutText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#FFFFFF',
    },
});

