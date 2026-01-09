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
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: AppConstants.getDeviceWidth(5),
        paddingTop: AppConstants.getDeviceHeight(2),
        paddingBottom: AppConstants.getDeviceHeight(2),
        backgroundColor: '#FFFFFF',
        borderBottomWidth: 1,
        borderBottomColor: '#F0F0F0',
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#1A1A1A',
    },
    markAllRead: {
        fontSize: 14,
        color: '#2E7D32',
        fontWeight: '600',
    },
    listContent: {
        padding: AppConstants.getDeviceWidth(3),
    },
    notificationItem: {
        flexDirection: 'row',
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: AppConstants.getDeviceWidth(4),
        marginBottom: AppConstants.getDeviceHeight(1.5),
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    notificationRead: {
        opacity: 0.7,
    },
    notificationIconContainer: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: '#F0F7F0',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: AppConstants.getDeviceWidth(3),
    },
    notificationIcon: {
        fontSize: 24,
    },
    notificationContent: {
        flex: 1,
    },
    notificationTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#1A1A1A',
        marginBottom: AppConstants.getDeviceHeight(0.5),
    },
    notificationMessage: {
        fontSize: 14,
        color: '#666',
        marginBottom: AppConstants.getDeviceHeight(0.5),
    },
    notificationTime: {
        fontSize: 12,
        color: '#999',
    },
    unreadDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: '#2E7D32',
        marginLeft: AppConstants.getDeviceWidth(2),
        alignSelf: 'center',
    },
});

