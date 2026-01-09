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
        paddingTop: AppConstants.getDeviceHeight(6),
        paddingBottom: AppConstants.getDeviceHeight(3),
    },
    logoCircle: {
        width: 100,
        height: 100,
        borderRadius: 50,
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
        fontSize: 50,
    },
    logoText: {
        fontSize: 28,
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
        paddingTop: AppConstants.getDeviceHeight(4),
        marginTop: AppConstants.getDeviceHeight(2),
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
        marginBottom: AppConstants.getDeviceHeight(3),
    },
    // Input Styles
    inputContainer: {
        marginBottom: AppConstants.getDeviceHeight(2),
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
    // Error Text
    errorText: {
        fontSize: 14,
        color: '#FF4444',
        marginTop: AppConstants.getDeviceHeight(-1),
        marginBottom: AppConstants.getDeviceHeight(1),
        marginLeft: AppConstants.getDeviceWidth(1),
    },
    // Terms and Conditions
    termsContainer: {
        marginTop: AppConstants.getDeviceHeight(1),
        marginBottom: AppConstants.getDeviceHeight(2),
    },
    termsText: {
        fontSize: 12,
        color: '#666',
        lineHeight: 18,
        textAlign: 'center',
    },
    termsLink: {
        color: '#2E7D32',
        fontWeight: '600',
    },
    // Button Styles
    signUpButton: {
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
    signUpButtonDisabled: {
        backgroundColor: '#CCCCCC',
        shadowOpacity: 0,
        elevation: 0,
    },
    buttonText: {
        fontSize: 18,
        color: '#FFFFFF',
        fontWeight: 'bold',
        letterSpacing: 0.5,
    },
    // Login Section
    loginContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: AppConstants.getDeviceHeight(3),
        marginBottom: AppConstants.getDeviceHeight(2),
    },
    loginText: {
        fontSize: 14,
        color: '#666',
    },
    loginLink: {
        fontSize: 14,
        color: '#2E7D32',
        fontWeight: 'bold',
    },
});

