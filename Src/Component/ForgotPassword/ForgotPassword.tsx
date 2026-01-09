import { View, Text, TextInput, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform } from 'react-native'
import React, { useState } from 'react'
import styles from './styles'
import * as AppConstants from '../../helper/AppConstants'

type ForgotPasswordProps = {
    navigation: any
}

const ForgotPassword = ({ navigation }: ForgotPasswordProps) => {
    const [mobileNumber, setMobileNumber] = useState('')
    const [otp, setOtp] = useState('')
    const [newPassword, setNewPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [showNewPassword, setShowNewPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)
    const [step, setStep] = useState(1) // 1: Mobile, 2: OTP, 3: New Password

    const handleSendOTP = () => {
        if (mobileNumber.length === 10) {
            setStep(2)
        }
    }

    const handleVerifyOTP = () => {
        if (otp.length === 6) {
            setStep(3)
        }
    }

    const handleResetPassword = () => {
        if (newPassword === confirmPassword && newPassword.length >= 6) {
            // Navigate to login
            navigation.navigate('Login')
        }
    }

    return (
        <KeyboardAvoidingView 
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <ScrollView 
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
            >
                {/* Logo Section */}
                <View style={styles.logoContainer}>
                    <View style={styles.logoCircle}>
                        <Text style={styles.logoEmoji}>🔐</Text>
                    </View>
                    <Text style={styles.logoText}>Reset Password</Text>
                    <Text style={styles.tagline}>We'll help you recover your account</Text>
                </View>

                {/* Form Section */}
                <View style={styles.formContainer}>
                    {/* Step 1: Mobile Number */}
                    {step === 1 && (
                        <>
                            <Text style={styles.welcomeText}>Forgot Password?</Text>
                            <Text style={styles.subtitleText}>Enter your mobile number to receive OTP</Text>

                            <View style={styles.inputContainer}>
                                <Text style={styles.labelText}>Mobile Number</Text>
                                <TextInput 
                                    style={styles.textinput}
                                    value={mobileNumber}
                                    placeholder="Enter your mobile number"
                                    placeholderTextColor={AppConstants.colorConst.gray}
                                    keyboardType="phone-pad"
                                    maxLength={10}
                                    onChangeText={(text) => {
                                        setMobileNumber(text)
                                    }}
                                />
                            </View>

                            <TouchableOpacity 
                                onPress={handleSendOTP}
                                style={[styles.submitButton, mobileNumber.length !== 10 && styles.submitButtonDisabled]}
                                activeOpacity={0.8}
                                disabled={mobileNumber.length !== 10}
                            >
                                <Text style={styles.buttonText}>Send OTP</Text>
                            </TouchableOpacity>
                        </>
                    )}

                    {/* Step 2: OTP Verification */}
                    {step === 2 && (
                        <>
                            <Text style={styles.welcomeText}>Enter OTP</Text>
                            <Text style={styles.subtitleText}>We've sent a 6-digit code to {mobileNumber}</Text>

                            <View style={styles.inputContainer}>
                                <Text style={styles.labelText}>OTP Code</Text>
                                <TextInput 
                                    style={styles.textinput}
                                    value={otp}
                                    placeholder="Enter 6-digit OTP"
                                    placeholderTextColor={AppConstants.colorConst.gray}
                                    keyboardType="number-pad"
                                    maxLength={6}
                                    onChangeText={(text) => {
                                        setOtp(text)
                                    }}
                                />
                            </View>

                            <View style={styles.resendContainer}>
                                <Text style={styles.resendText}>Didn't receive OTP? </Text>
                                <TouchableOpacity>
                                    <Text style={styles.resendLink}>Resend</Text>
                                </TouchableOpacity>
                            </View>

                            <TouchableOpacity 
                                onPress={handleVerifyOTP}
                                style={[styles.submitButton, otp.length !== 6 && styles.submitButtonDisabled]}
                                activeOpacity={0.8}
                                disabled={otp.length !== 6}
                            >
                                <Text style={styles.buttonText}>Verify OTP</Text>
                            </TouchableOpacity>
                        </>
                    )}

                    {/* Step 3: New Password */}
                    {step === 3 && (
                        <>
                            <Text style={styles.welcomeText}>Create New Password</Text>
                            <Text style={styles.subtitleText}>Enter your new password</Text>

                            <View style={styles.inputContainer}>
                                <Text style={styles.labelText}>New Password</Text>
                                <TextInput 
                                    style={styles.textinput}
                                    placeholder="Enter new password"
                                    secureTextEntry={!showNewPassword}
                                    value={newPassword}
                                    placeholderTextColor={AppConstants.colorConst.gray}
                                    onChangeText={(text) => {
                                        setNewPassword(text)
                                    }}
                                />
                                <TouchableOpacity 
                                    style={styles.eyeIcon}
                                    onPress={() => setShowNewPassword(!showNewPassword)}
                                >
                                    <Text style={styles.eyeIconText}>{showNewPassword ? '👁️' : '👁️‍🗨️'}</Text>
                                </TouchableOpacity>
                            </View>

                            <View style={styles.inputContainer}>
                                <Text style={styles.labelText}>Confirm Password</Text>
                                <TextInput 
                                    style={styles.textinput}
                                    placeholder="Confirm new password"
                                    secureTextEntry={!showConfirmPassword}
                                    value={confirmPassword}
                                    placeholderTextColor={AppConstants.colorConst.gray}
                                    onChangeText={(text) => {
                                        setConfirmPassword(text)
                                    }}
                                />
                                <TouchableOpacity 
                                    style={styles.eyeIcon}
                                    onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                                >
                                    <Text style={styles.eyeIconText}>{showConfirmPassword ? '👁️' : '👁️‍🗨️'}</Text>
                                </TouchableOpacity>
                            </View>

                            {confirmPassword.length > 0 && newPassword !== confirmPassword && (
                                <Text style={styles.errorText}>Passwords do not match</Text>
                            )}

                            <TouchableOpacity 
                                onPress={handleResetPassword}
                                style={[styles.submitButton, (newPassword !== confirmPassword || newPassword.length < 6) && styles.submitButtonDisabled]}
                                activeOpacity={0.8}
                                disabled={newPassword !== confirmPassword || newPassword.length < 6}
                            >
                                <Text style={styles.buttonText}>Reset Password</Text>
                            </TouchableOpacity>
                        </>
                    )}

                    {/* Back to Login */}
                    <View style={styles.backToLoginContainer}>
                        <Text style={styles.backToLoginText}>Remember your password? </Text>
                        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                            <Text style={styles.backToLoginLink}>Login</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    )
}

export default ForgotPassword

