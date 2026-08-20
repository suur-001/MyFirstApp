import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import styles from '../../styles/styles';

export default function SettingsToggleRow({
  icon,
  title,
  value,
  onChange,
  last = false,
}) {
  return (
    <View
      style={[
        styles.settingsRow,
        last && styles.settingsRowLast,
      ]}
    >
      <Ionicons
        name={icon}
        size={29}
        color="#68137B"
      />

      <Text style={styles.settingsRowText}>
        {title}
      </Text>

      <Pressable
        style={[
          styles.customSwitch,
          value && styles.customSwitchActive,
        ]}
        onPress={() => onChange(!value)}
      >
        <View
          style={[
            styles.customSwitchKnob,
            value && styles.customSwitchKnobActive,
          ]}
        />
      </Pressable>
    </View>
  );
}
