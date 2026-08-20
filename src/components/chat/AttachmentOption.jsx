import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import styles from '../../styles/styles';

export default function AttachmentOption({
  icon,
  label,
  active = false,
  onPress,
}) {
  return (
    <Pressable
      style={
        styles.attachmentOption
      }
      onPress={onPress}
    >
      <View
        style={[
          styles.attachmentOptionIcon,

          active &&
            styles
              .attachmentOptionIconActive,
        ]}
      >
        <Ionicons
          name={icon}
          size={27}
          color="#FFFFFF"
        />
      </View>

      <Text
        style={
          styles.attachmentOptionLabel
        }
      >
        {label}
      </Text>
    </Pressable>
  );
}
