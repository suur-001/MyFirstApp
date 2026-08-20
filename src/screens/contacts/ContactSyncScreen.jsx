import React, { useState } from 'react';
import { Alert, ImageBackground, Pressable, StatusBar, Text, View } from 'react-native';
import * as Contacts from 'expo-contacts';
import styles from '../../styles/styles';

export default function ContactSyncScreen({
  onBack,
  onSynced,
  onSkip,
}) {
  const [loading, setLoading] = useState(false);

  async function handleSyncContacts() {
    try {
      setLoading(true);

      const { status } =
        await Contacts.requestPermissionsAsync();

      if (status !== 'granted') {
        Alert.alert(
          'Contacts permission',
          'SABI needs permission to check which of your contacts are already using the app.'
        );

        return;
      }

      const { data } = await Contacts.getContactsAsync({
        fields: [
          Contacts.Fields.Name,
          Contacts.Fields.PhoneNumbers,
        ],
      });

      console.log(
        'Contacts found:',
        data.length
      );

      /*
       * Later, DO NOT upload the complete contact book
       * directly without designing the privacy flow.
       *
       * You can extract/normalize phone numbers and
       * send the required discovery data to your backend.
       */

      onSynced(data);
    } catch (error) {
      console.log(
        'Contact sync error:',
        error
      );

      Alert.alert(
        'Unable to sync contacts',
        'Something went wrong while accessing your contacts.'
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <ImageBackground
      source={require('../../assets/contacts-background.png')}
      style={styles.contactsBackground}
      resizeMode="cover"
    >
      <StatusBar
        barStyle="dark-content"
        backgroundColor="transparent"
        translucent
      />

      {/* Back button */}

      <Pressable
        style={styles.contactsBackButton}
        onPress={onBack}
      >
        <Text style={styles.contactsBackText}>
          ←
        </Text>
      </Pressable>

      {/* Editable content */}

      <View style={styles.contactsContent}>
        <Text style={styles.contactsTitle}>
          Find people you know
        </Text>

        <Text style={styles.contactsDescription}>
          Sabi can check your contacts to show who’s
          already around. We never message anyone
          without you asking.
        </Text>

        <Pressable
          style={({ pressed }) => [
            styles.syncContactsButton,
            pressed && styles.buttonPressed,
            loading && styles.disabledButton,
          ]}
          disabled={loading}
          onPress={handleSyncContacts}
        >
          <Text style={styles.syncContactsButtonText}>
            {loading
              ? 'Checking contacts...'
              : 'Sync contact'}
          </Text>
        </Pressable>

        <Pressable
          style={styles.notNowButton}
          onPress={onSkip}
          disabled={loading}
        >
          <Text style={styles.notNowText}>
            Not now
          </Text>
        </Pressable>
      </View>
    </ImageBackground>
  );
}

/* ---------------- CHAT SCREEN ---------------- */
