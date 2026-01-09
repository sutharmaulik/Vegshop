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
        alignItems: 'flex-start',
        paddingHorizontal: AppConstants.getDeviceWidth(5),
        paddingTop: AppConstants.getDeviceHeight(2),
        paddingBottom: AppConstants.getDeviceHeight(2),
        backgroundColor: '#FFFFFF',
    },
    headerLeft: {
        flex: 1,
    },
    greeting: {
        fontSize: 14,
        color: '#666',
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#1A1A1A',
        marginTop: AppConstants.getDeviceHeight(0.5),
    },
    cartButton: {
        position: 'relative',
        width: 44,
        height: 44,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: AppConstants.getDeviceHeight(0.5),
    },
    cartIcon: {
        fontSize: 26,
    },
    cartBadge: {
        position: 'absolute',
        top: 4,
        right: 4,
        backgroundColor: '#FF4444',
        borderRadius: 10,
        minWidth: 18,
        height: 18,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 4,
        borderWidth: 2,
        borderColor: '#FFFFFF',
    },
    cartBadgeText: {
        color: '#FFFFFF',
        fontSize: 11,
        fontWeight: 'bold',
    },
    categoriesWrapper: {
        backgroundColor: '#FFFFFF',
        paddingBottom: AppConstants.getDeviceHeight(1),
    },
    categoriesContainer: {
        height: AppConstants.getDeviceHeight(6),
    },
    categoriesContent: {
        paddingHorizontal: AppConstants.getDeviceWidth(5),
        // paddingVertical: AppConstants.getDeviceHeight(1.5),
        alignItems: 'center',
    },
    categoryChip: {
        paddingHorizontal: AppConstants.getDeviceWidth(5),
        paddingVertical: AppConstants.getDeviceHeight(1.2),
        borderRadius: 20,
        backgroundColor: '#FFFFFF',
        marginRight: AppConstants.getDeviceWidth(2.5),
        borderWidth: 1,
        borderColor: '#E0E0E0',
        minHeight: 36,
        justifyContent: 'center',
        alignItems: 'center',
    },
    categoryChipActive: {
        backgroundColor: '#2E7D32',
        borderColor: '#2E7D32',
    },
    categoryText: {
        fontSize: 14,
        color: '#666',
        fontWeight: '500',
    },
    categoryTextActive: {
        color: '#FFFFFF',
    },
    listContent: {
        padding: AppConstants.getDeviceWidth(3),
        paddingBottom: AppConstants.getDeviceHeight(10),
    },
    row: {
        justifyContent: 'space-between',
    },
    vegCard: {
        width: '48%',
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        marginBottom: AppConstants.getDeviceHeight(2),
        padding: AppConstants.getDeviceWidth(3),
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    vegImageContainer: {
        width: '100%',
        height: AppConstants.getDeviceHeight(15),
        backgroundColor: '#F0F7F0',
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: AppConstants.getDeviceHeight(1),
    },
    vegEmoji: {
        fontSize: 50,
    },
    vegInfo: {
        marginTop: AppConstants.getDeviceHeight(0.5),
    },
    vegName: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#1A1A1A',
        marginBottom: AppConstants.getDeviceHeight(0.5),
    },
    vegPrice: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#2E7D32',
        marginBottom: AppConstants.getDeviceHeight(0.3),
    },
    vegStock: {
        fontSize: 12,
        color: '#4CAF50',
        fontWeight: '500',
    },
});

