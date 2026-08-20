import React, { useState } from 'react';
import { Alert, ImageBackground, Platform, Pressable, StatusBar, Text, View } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import styles from '../../styles/styles';

export default function BirthDateScreen({
  onBack,
  onContinue,
}) {
  const [birthDate, setBirthDate] = useState(null);
  const [showDatePicker, setShowDatePicker] = useState(false);

  function handleDateChange(event, selectedDate) {
    // Android closes the picker after choosing/cancelling.
    if (Platform.OS === 'android') {
      setShowDatePicker(false);
    }

    // User pressed cancel.
    if (event?.type === 'dismissed') {
      return;
    }

    if (selectedDate) {
      setBirthDate(selectedDate);
    }
  }

  function handleContinue() {
    if (!birthDate) {
      Alert.alert(
        'Select your date of birth',
        'Please select your date of birth before continuing.'
      );

      return;
    }

    onContinue(birthDate);
  }

  function formatDate(date) {
    if (!date) {
      return 'Select your date of birth';
    }

    return date.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
  }

  return (
    <ImageBackground
      source={require('../../assets/birth-background.png')}
      style={styles.birthBackground}
      resizeMode="cover"
    >
      <StatusBar
        barStyle="dark-content"
        backgroundColor="transparent"
        translucent
      />

      {/* Back button */}

      <Pressable
        style={styles.birthBackButton}
        onPress={onBack}
      >
        <Text style={styles.birthBackText}>
          ←
        </Text>
      </Pressable>

      <View style={styles.birthContent}>
        <Text style={styles.birthTitle}>
          When were you born?
        </Text>

        <Text style={styles.birthDescription}>
          To get started on{' '}
          <Text style={styles.birthHighlight}>
            SABI
          </Text>
          , please confirm your age. We value your privacy,
          so this information will never be shown on your
          profile.
        </Text>

        {/* DATE FIELD */}

        <Pressable
          style={styles.dateField}
          onPress={() => setShowDatePicker(true)}
        >
          <Text style={styles.calendarIcon}>
            ▣
          </Text>

          <Text
            style={[
              styles.dateFieldText,
              birthDate && styles.selectedDateText,
            ]}
          >
            {formatDate(birthDate)}
          </Text>
        </Pressable>

        {/* CONTINUE */}

        <Pressable
          style={({ pressed }) => [
            styles.birthDateContinueButton,
            pressed && styles.buttonPressed,
          ]}
          onPress={handleContinue}
        >
          <Text style={styles.birthDateContinueText}>
            Continue
          </Text>
        </Pressable>
      </View>

      {/* PRIVACY INFORMATION CARD */}

<View style={styles.privacyCard}>
  <View style={styles.privacyIconCircle}>
    <Text style={styles.privacyIcon}>
      🔐
    </Text>
  </View>

  <View style={styles.privacyTextContainer}>
    <Text style={styles.privacyTitle}>
      Your privacy is important
    </Text>

    <Text style={styles.privacyDescription}>
      We are committed to protecting your privacy; your date
      of birth will remain strictly confidential and will not
      be shared.
    </Text>
  </View>
</View>

      {/* NATIVE CALENDAR */}

      {showDatePicker && (
        <DateTimePicker
          value={birthDate || new Date(2000, 0, 1)}
          mode="date"
          display={Platform.OS === 'ios' ? 'spinner' : 'calendar'}
          maximumDate={new Date()}
          minimumDate={new Date(1900, 0, 1)}
          onChange={handleDateChange}
        />
      )}
    </ImageBackground>
  );
}

/* ---------------- CONTACTSYNC SCREEN ---------------- */
