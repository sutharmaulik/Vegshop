import { View, Text, TextInput, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform } from 'react-native'
import React, { useState } from 'react'
import styles from './styles';
import * as AppConstants from '../../helper/AppConstants';

type LoginProps = {
    navigation: any
}

const login = ({ navigation }: LoginProps) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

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
                    <Text style={styles.tagline}>Fresh Vegetables, Delivered Daily</Text>
                </View>

                {/* Login Form Section */}
                <View style={styles.formContainer}>
                    <Text style={styles.welcomeText}>Welcome Back!</Text>
                    <Text style={styles.subtitleText}>Sign in to continue</Text>

                    {/* Mobile Number Input */}
                    <View style={styles.inputContainer}>
                        <Text style={styles.labelText}>Mobile Number</Text>
                        <TextInput 
                            style={styles.textinput}
                            value={username}
                            placeholder="Enter your mobile number"
                            placeholderTextColor={AppConstants.colorConst.gray}
                            keyboardType="phone-pad"
                            onChangeText={(res) => {
                                setUsername(res);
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
                            onChangeText={(res) => {
                                setPassword(res)
                            }}
                        />
                        <TouchableOpacity 
                            style={styles.eyeIcon}
                            onPress={() => setShowPassword(!showPassword)}
                        >
                            <Text style={styles.eyeIconText}>{showPassword ? '👁️' : '👁️‍🗨️'}</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Forgot Password */}
                    <TouchableOpacity 
                        style={styles.forgotPasswordContainer}
                        onPress={() => navigation.navigate('ForgotPassword')}
                    >
                        <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
                    </TouchableOpacity>

                    {/* Login Button */}
                    <TouchableOpacity 
                        onPress={() => {
                            navigation.navigate('MainTabs')
                        }} 
                        style={styles.loginButton}
                        activeOpacity={0.8}
                    >
                        <Text style={styles.buttonText}>Login</Text>
                    </TouchableOpacity>

                    {/* Sign Up Link */}
                    <View style={styles.signUpContainer}>
                        <Text style={styles.signUpText}>Don't have an account? </Text>
                        <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
                            <Text style={styles.signUpLink}>Sign Up</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    )
}

export default login