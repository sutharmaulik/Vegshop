import { View, Text, TextInput, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform } from 'react-native'
import React, { useState } from 'react'
import styles from './styles'
import * as AppConstants from '../../helper/AppConstants'

type SignUpProps = {
    navigation: any
}

const SignUp = ({ navigation }: SignUpProps) => {
    const [fullName, setFullName] = useState('')
    const [mobileNumber, setMobileNumber] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)

    const handleSignUp = () => {
        if (password === confirmPassword && password.length >= 6) {
            // Navigate to main tabs after signup
            navigation.navigate('MainTabs')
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
                        <Text style={styles.logoEmoji}>🥬</Text>
                    </View>
                    <Text style={styles.logoText}>VegShop</Text>
                    <Text style={styles.tagline}>Join us for fresh vegetables</Text>
                </View>

                {/* Sign Up Form Section */}
                <View style={styles.formContainer}>
                    <Text style={styles.welcomeText}>Create Account</Text>
                    <Text style={styles.subtitleText}>Sign up to get started</Text>

                    {/* Full Name Input */}
                    <View style={styles.inputContainer}>
                        <Text style={styles.labelText}>Full Name</Text>
                        <TextInput 
                            style={styles.textinput}
                            value={fullName}
                            placeholder="Enter your full name"
                            placeholderTextColor={AppConstants.colorConst.gray}
                            onChangeText={(text) => {
                                setFullName(text)
                            }}
                        />
                    </View>

                    {/* Mobile Number Input */}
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

                    {/* Email Input */}
                    <View style={styles.inputContainer}>
                        <Text style={styles.labelText}>Email Address</Text>
                        <TextInput 
                            style={styles.textinput}
                            value={email}
                            placeholder="Enter your email"
                            placeholderTextColor={AppConstants.colorConst.gray}
                            keyboardType="email-address"
                            autoCapitalize="none"
                            onChangeText={(text) => {
                                setEmail(text)
                            }}
                        />
                    </View>

                    {/* Password Input */}
                    <View style={styles.inputContainer}>
                        <Text style={styles.labelText}>Password</Text>
                        <TextInput 
                            style={styles.textinput}
                            placeholder="Enter your password"
                            secureTextEntry={!showPassword}
                            value={password}
                            placeholderTextColor={AppConstants.colorConst.gray}
                            onChangeText={(text) => {
                                setPassword(text)
                            }}
                        />
                        <TouchableOpacity 
                            style={styles.eyeIcon}
                            onPress={() => setShowPassword(!showPassword)}
                        >
                            <Text style={styles.eyeIconText}>{showPassword ? '👁️' : '👁️‍🗨️'}</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Confirm Password Input */}
                    <View style={styles.inputContainer}>
                        <Text style={styles.labelText}>Confirm Password</Text>
                        <TextInput 
                            style={styles.textinput}
                            placeholder="Confirm your password"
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

                    {confirmPassword.length > 0 && password !== confirmPassword && (
                        <Text style={styles.errorText}>Passwords do not match</Text>
                    )}

                    {/* Terms and Conditions */}
                    <View style={styles.termsContainer}>
                        <Text style={styles.termsText}>
                            By signing up, you agree to our{' '}
                            <Text style={styles.termsLink}>Terms & Conditions</Text>
                            {' '}and{' '}
                            <Text style={styles.termsLink}>Privacy Policy</Text>
                        </Text>
                    </View>

                    {/* Sign Up Button */}
                    <TouchableOpacity 
                        onPress={handleSignUp}
                        style={[styles.signUpButton, (password !== confirmPassword || password.length < 6 || !fullName || !mobileNumber || !email) && styles.signUpButtonDisabled]}
                        activeOpacity={0.8}
                        disabled={password !== confirmPassword || password.length < 6 || !fullName || !mobileNumber || !email}
                    >
                        <Text style={styles.buttonText}>Sign Up</Text>
                    </TouchableOpacity>

                    {/* Login Link */}
                    <View style={styles.loginContainer}>
                        <Text style={styles.loginText}>Already have an account? </Text>
                        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                            <Text style={styles.loginLink}>Login</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    )
}

export default SignUp

