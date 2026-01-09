import { StyleSheet } from 'react-native';
import * as AppConstants from '../../helper/AppConstants';

export default StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8F9FA',
    },
    scrollContent: {
        flexGrow: 1,
        paddingBottom: AppConstants.getDeviceHeight(5),
    },
    // Logo Section Styles
    logoContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: AppConstants.getDeviceHeight(10),
        paddingBottom: AppConstants.getDeviceHeight(5),
    },
    logoCircle: {
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: '#2E7D32',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: AppConstants.getDeviceHeight(2),
        shadowColor: '#2E7D32',
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
    },
    logoEmoji: {
        fontSize: 60,
    },
    logoText: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#2E7D32',
        marginTop: AppConstants.getDeviceHeight(1),
        letterSpacing: 1,
    },
    tagline: {
        fontSize: 14,
        color: '#666',
        marginTop: AppConstants.getDeviceHeight(1),
        fontStyle: 'italic',
    },
    // Form Section Styles
    formContainer: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        paddingHorizontal: AppConstants.getDeviceWidth(8),
        paddingTop: AppConstants.getDeviceHeight(5),
        marginTop: AppConstants.getDeviceHeight(3),
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: -2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 5,
    },
    welcomeText: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#1A1A1A',
        marginBottom: AppConstants.getDeviceHeight(0.5),
    },
    subtitleText: {
        fontSize: 16,
        color: '#666',
        marginBottom: AppConstants.getDeviceHeight(4),
    },
    // Input Styles
    inputContainer: {
        marginBottom: AppConstants.getDeviceHeight(2.5),
        position: 'relative',
    },
    labelText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#333',
        marginBottom: AppConstants.getDeviceHeight(1),
        marginLeft: AppConstants.getDeviceWidth(1),
    },
    textinput: {
        width: '100%',
        height: AppConstants.getDeviceHeight(7),
        borderWidth: 1.5,
        borderColor: '#E0E0E0',
        borderRadius: 12,
        fontSize: 16,
        paddingLeft: AppConstants.getDeviceWidth(4),
        paddingRight: AppConstants.getDeviceWidth(12),
        backgroundColor: '#FAFAFA',
        color: '#1A1A1A',
    },
    eyeIcon: {
        position: 'absolute',
        right: AppConstants.getDeviceWidth(4),
        top: AppConstants.getDeviceHeight(5.5),
        padding: AppConstants.getDeviceWidth(1),
    },
    eyeIconText: {
        fontSize: 20,
    },
    // Forgot Password
    forgotPasswordContainer: {
        alignItems: 'flex-end',
        marginBottom: AppConstants.getDeviceHeight(3),
    },
    forgotPasswordText: {
        fontSize: 14,
        color: '#2E7D32',
        fontWeight: '600',
    },
    // Button Styles
    loginButton: {
        width: '100%',
        height: AppConstants.getDeviceHeight(7),
        backgroundColor: '#2E7D32',
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: AppConstants.getDeviceHeight(1),
        shadowColor: '#2E7D32',
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
    buttonText: {
        fontSize: 18,
        color: '#FFFFFF',
        fontWeight: 'bold',
        letterSpacing: 0.5,
    },
    // Sign Up Section
    signUpContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: AppConstants.getDeviceHeight(4),
    },
    signUpText: {
        fontSize: 14,
        color: '#666',
    },
    signUpLink: {
        fontSize: 14,
        color: '#2E7D32',
        fontWeight: 'bold',
    },
});