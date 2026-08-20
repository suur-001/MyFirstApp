import React from 'react';
import { Pressable, Text } from 'react-native';
import styles from '../../styles/styles';

export default function ProfileTextAction({
  title,
  onPress,
  danger = false,
  last = false,
}) {
  return (
    <Pressable
      style={[
        styles.profileTextAction,

        last &&
          styles.profileTextActionLast,
      ]}
      onPress={onPress}
    >
      <Text
        style={[
          styles.profileTextActionText,

          danger &&
            styles.profileDangerText,
        ]}
      >
        {title}
      </Text>
    </Pressable>
  );
}
/* -------------AUDIOCALL SCREEN ---------------- */
