import React from 'react';
import { ImageBackground, Pressable, StatusBar, Text, View } from 'react-native';
import { screenText } from '../../constants/screenText';
import styles from '../../styles/styles';

export default function CommunityScreen({ onGetStarted }) {
  return (
    <ImageBackground
      source={require('../../assets/community-background.png')}
      style={styles.screen}
      resizeMode="cover"
    >
      <StatusBar hidden />

      <View style={styles.communityContent}>
        <Text style={styles.communityTitle}>
          {screenText.communityTitle}
        </Text>

        <Text style={styles.communityDescription}>
          {screenText.communityDescription}
        </Text>

        <Pressable
          style={({ pressed }) => [
            styles.primaryButton,
            pressed && styles.buttonPressed,
          ]}
          onPress={onGetStarted}
        >
          <Text style={styles.primaryButtonText}>
            {screenText.getStartedButton}
          </Text>
        </Pressable>
      </View>
    </ImageBackground>
  );
}
