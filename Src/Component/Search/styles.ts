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
    searchHeader: {
        backgroundColor: '#FFFFFF',
        paddingHorizontal: AppConstants.getDeviceWidth(5),
        paddingTop: AppConstants.getDeviceHeight(2),
        paddingBottom: AppConstants.getDeviceHeight(2),
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F5F5F5',
        borderRadius: 12,
        paddingHorizontal: AppConstants.getDeviceWidth(4),
        height: AppConstants.getDeviceHeight(6),
    },
    searchIcon: {
        fontSize: 20,
        marginRight: AppConstants.getDeviceWidth(2),
    },
    searchInput: {
        flex: 1,
        fontSize: 16,
        color: '#1A1A1A',
    },
    clearIcon: {
        fontSize: 18,
        color: '#666',
        padding: AppConstants.getDeviceWidth(1),
    },
    content: {
        flex: 1,
    },
    section: {
        padding: AppConstants.getDeviceWidth(5),
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1A1A1A',
        marginBottom: AppConstants.getDeviceHeight(2),
    },
    recentContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
    recentChip: {
        backgroundColor: '#FFFFFF',
        paddingHorizontal: AppConstants.getDeviceWidth(4),
        paddingVertical: AppConstants.getDeviceHeight(1),
        borderRadius: 20,
        marginRight: AppConstants.getDeviceWidth(2),
        marginBottom: AppConstants.getDeviceHeight(1),
        borderWidth: 1,
        borderColor: '#E0E0E0',
    },
    recentText: {
        fontSize: 14,
        color: '#333',
    },
    popularItem: {
        flexDirection: 'row',
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: AppConstants.getDeviceWidth(4),
        marginBottom: AppConstants.getDeviceHeight(1.5),
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    popularEmoji: {
        fontSize: 40,
        marginRight: AppConstants.getDeviceWidth(3),
    },
    popularInfo: {
        flex: 1,
    },
    popularName: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#1A1A1A',
        marginBottom: AppConstants.getDeviceHeight(0.5),
    },
    popularPrice: {
        fontSize: 16,
        color: '#2E7D32',
        fontWeight: '600',
    },
    resultsContainer: {
        padding: AppConstants.getDeviceWidth(5),
    },
    resultsText: {
        fontSize: 16,
        color: '#666',
    },
});

