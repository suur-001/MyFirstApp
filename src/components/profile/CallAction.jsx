import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import styles from '../../styles/styles';

export default function CallAction({
  icon,
  label,
  active,
  onPress,
}) {
  return (
    <Pressable
      style={
        styles.callAction
      }
      onPress={onPress}
    >
      <View
        style={[
          styles.callActionCircle,

          active &&
            styles.callActionCircleActive,
        ]}
      >
        <Ionicons
          name={icon}
          size={34}
          color="#5E1470"
        />
      </View>

      <Text
        style={
          styles.callActionLabel
        }
      >
        {label}
      </Text>
    </Pressable>
  );
}
/* ---------------- MESSAGESEARCH SCREEN ---------------- */
