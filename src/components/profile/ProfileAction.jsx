import React from 'react';
import { Pressable, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import styles from '../../styles/styles';

export default function ProfileAction({
  icon,
  title,
  onPress,
}) {
  return (
    <Pressable
      style={
        styles.profileActionBox
      }
      onPress={onPress}
    >
      <Ionicons
        name={icon}
        size={31}
        color="#68137B"
      />

      <Text
        style={
          styles.profileActionText
        }
      >
        {title}
      </Text>
    </Pressable>
  );
}
