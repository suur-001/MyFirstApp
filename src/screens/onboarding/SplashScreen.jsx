import React, { useEffect } from 'react';
import { ImageBackground, StatusBar, Text } from 'react-native';
import { screenText } from '../../constants/screenText';
import styles from '../../styles/styles';

export default function SplashScreen({ onFinish }) {
  useEffect(() => {
    const timer = setTimeout(onFinish, 3000);

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <ImageBackground
      source={require('../../assets/splash-background.png')}
      style={styles.screen}
      resizeMode="cover"
    >
      <StatusBar hidden />

      <Text style={styles.splashLogo}>
        {screenText.appName}
      </Text>
    </ImageBackground>
  );
}

/* ---------------- COMMUNITY SCREEN ---------------- */
