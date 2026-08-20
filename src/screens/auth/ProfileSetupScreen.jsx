import React, { useState } from 'react';
import { Alert, Image, ImageBackground, KeyboardAvoidingView, Platform, Pressable, StatusBar, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import EmojiPicker from '../../components/common/EmojiPicker';
import styles from '../../styles/styles';

export default function ProfileSetupScreen({
  onBack,
  onContinue,
}) {
  const [name, setName] = useState('');
  const [profileImage, setProfileImage] = useState(null);
  const [profileEmojiVisible, setProfileEmojiVisible,] = useState(false);
  function addEmojiToName(emoji) {
  setName(
    (previousName) =>
      previousName + emoji
  );
}

  async function pickProfileImage() {
    const permission =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert(
        'Permission required',
        'Please allow SABI to access your photos.'
      );
      return;
    }

    const result =
      await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

    if (!result.canceled) {
      setProfileImage(result.assets[0].uri);
    }
  }

  function handleContinue() {
    const cleanName = name.trim();

    if (cleanName.length < 2) {
      Alert.alert(
        'Enter your name',
        'Please enter the name you want people to see.'
      );
      return;
    }

    onContinue({
      name: cleanName,
      profileImage,
    });
  }

  const displayedImage = profileImage
    ? { uri: profileImage }
    : require('../../assets/default-profile.png');

  return (
    <KeyboardAvoidingView
      style={styles.profileKeyboardContainer}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ImageBackground
        source={require('../../assets/profile-background.png')}
        style={styles.profileBackground}
        resizeMode="cover"
      >
        <StatusBar
          barStyle="dark-content"
          backgroundColor="transparent"
          translucent
        />

        <Pressable
          style={styles.profileBackButton}
          onPress={onBack}
        >
          <Text style={styles.profileBackText}>←</Text>
        </Pressable>

        <View style={styles.profileSetupContent}>
          <Text style={styles.profileSetupTitle}>
            Set up profile
          </Text>

          <Text style={styles.profileSetupDescription}>
            This is how your profile will look
          </Text>

          <Pressable
            style={styles.profileImageContainer}
            onPress={pickProfileImage}
          >
            <Image
              source={displayedImage}
              style={styles.profileImage}
            />

            <View style={styles.addPhotoButton}>
              <Text style={styles.addPhotoText}>+</Text>
            </View>
          </Pressable>

          <View style={styles.profileNameRow}>
  <TextInput
    value={name}
    onChangeText={setName}
    placeholder="Type your name here"
    placeholderTextColor="#918B93"
    maxLength={40}
    style={styles.profileNameInput}
  />

  <Pressable
  style={styles.profileEmojiButton}
  onPress={() =>
    setProfileEmojiVisible(true)
  }
>
  <Ionicons
    name="happy-outline"
    size={32}
    color="#9550A4"
  />
</Pressable>
</View>

          <Pressable
            style={({ pressed }) => [
              styles.profileContinueButton,
              pressed && styles.buttonPressed,
            ]}
            onPress={handleContinue}
          >

            <Text style={styles.profileContinueText}>
              Continue
            </Text>
          </Pressable>
        </View>
        <EmojiPicker
  visible={profileEmojiVisible}

  onClose={() =>
    setProfileEmojiVisible(false)
  }

  onSelectEmoji={(emoji) =>
    addEmojiToName(emoji)
  }
/>
      </ImageBackground>
    </KeyboardAvoidingView>
  );
}
