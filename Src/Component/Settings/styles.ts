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
    scrollView: {
        flex: 1,
    },
    section: {
        marginTop: AppConstants.getDeviceHeight(2),
    },
    sectionTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: '#666',
        paddingHorizontal: AppConstants.getDeviceWidth(5),
        marginBottom: AppConstants.getDeviceHeight(1),
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    sectionContent: {
        backgroundColor: '#FFFFFF',
    },
    settingItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: AppConstants.getDeviceWidth(5),
        borderBottomWidth: 1,
        borderBottomColor: '#F0F0F0',
    },
    settingLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    settingIconContainer: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#F0F7F0',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: AppConstants.getDeviceWidth(3),
    },
    settingIcon: {
        fontSize: 20,
    },
    settingTitle: {
        fontSize: 16,
        color: '#1A1A1A',
        fontWeight: '500',
    },
    settingArrow: {
        fontSize: 24,
        color: '#999',
    },
    versionContainer: {
        alignItems: 'center',
        paddingVertical: AppConstants.getDeviceHeight(3),
    },
    versionText: {
        fontSize: 12,
        color: '#999',
    },
});

