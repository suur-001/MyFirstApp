import React, { useState } from 'react';
import { Alert, ImageBackground, KeyboardAvoidingView, Platform, Pressable, StatusBar, Text, TextInput, View } from 'react-native';
import styles from '../../styles/styles';

export default function VerificationScreen({
  phoneNumber,
  onBack,
  onContinue,
}) {
  const [code, setCode] = useState('');

  const maskedNumber = phoneNumber
    ? `${phoneNumber.slice(0, 4)}*******${phoneNumber.slice(-3)}`
    : '+234*******';

  function handleContinue() {
    if (code.length !== 4) {
      Alert.alert(
        'Incomplete code',
        'Please enter the four-digit verification code.'
      );
      return;
    }

    onContinue(code);
  }

  function handleResend() {
    Alert.alert(
      'Code resent',
      `A new verification code has been sent to ${maskedNumber}.`
    );

    /*
     * Later, replace this Alert with:
     *
     * POST /api/auth/resend-code
     */
  }

  function verifyCode() {
  console.log('Verification code:', code);
    Alert.alert(
        'Phone verified',
        'The verification interface is working.'
    );

  /*
   * Later, send the code to your Node.js backend:
   *
   * POST /api/auth/verify-phone
   *
   * {
   *   phoneNumber,
   *   code
   * }
   */
  }

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ImageBackground
        source={require('../../assets/otp-background.png')}
        style={styles.screen}
        resizeMode="cover"
      >
        <StatusBar hidden />

        <Pressable
          style={styles.otpBackButton}
          onPress={onBack}
        >
          <Text style={styles.otpBackText}>←</Text>
        </Pressable>

        <View style={styles.otpContent}>
          <Text style={styles.otpTitle}>
            We just sent you an SMS
          </Text>

          <Text style={styles.otpDescription}>
            Enter the security code we sent to
          </Text>

          <Text style={styles.maskedPhoneNumber}>
            {maskedNumber}
          </Text>

          <Pressable style={styles.otpBoxesContainer}>
            {[0, 1, 2, 3].map((index) => (
              <View
                key={index}
                style={[
                  styles.otpBox,
                  code.length === index && styles.activeOtpBox,
                ]}
              >
                <Text style={styles.otpNumber}>
                  {code[index] || ''}
                </Text>
              </View>
            ))}

            <TextInput
              value={code}
              onChangeText={(value) => {
                const numbersOnly = value.replace(/\D/g, '');
                setCode(numbersOnly.slice(0, 4));
              }}
              keyboardType="number-pad"
              maxLength={4}
              autoFocus
              caretHidden
              style={styles.hiddenOtpInput}
            />
          </Pressable>

          <View style={styles.resendRow}>
            <Text style={styles.resendQuestion}>
              Didn’t get code?
            </Text>

            <Pressable onPress={handleResend}>
              <Text style={styles.resendLink}>
                Resend it
              </Text>
            </Pressable>
          </View>

          <Pressable
            onPress={handleContinue}
            style={({ pressed }) => [
              styles.otpContinueButton,
              code.length !== 4 && styles.disabledButton,
              pressed && styles.buttonPressed,
            ]}
          >
            <Text style={styles.otpContinueText}>
              Continue
            </Text>
          </Pressable>
        </View>
      </ImageBackground>
    </KeyboardAvoidingView>
  );
}
