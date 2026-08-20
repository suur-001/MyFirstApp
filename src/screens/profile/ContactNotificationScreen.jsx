import React from 'react';
import { Alert, Image, Pressable, SafeAreaView, StatusBar, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { getPersonImage } from '../../utils/contactImages';
import SettingsToggleRow from '../../components/profile/SettingsToggleRow';
import styles from '../../styles/styles';

export default function ContactNotificationScreen({
  contact,
  mute,
  setMute,
  messageNotifications,
  setMessageNotifications,
  callNotifications,
  setCallNotifications,
  onBack,
}) {
  return (
    <SafeAreaView style={styles.notificationScreen}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#FBF5FC"
      />

      {/* HEADER */}

      <View style={styles.notificationHeader}>

  <Pressable
    style={styles.notificationBackButton}
    onPress={() => {
      if (onBack) {
        onBack();
      }
    }}
    hitSlop={{
      top: 15,
      bottom: 15,
      left: 15,
      right: 15,
    }}
  >
    <Ionicons
      name="chevron-back"
      size={31}
      color="#68137B"
    />
  </Pressable>


  <Text style={styles.notificationHeaderTitle}>
    Notifications
  </Text>


  <View style={styles.notificationHeaderSpacer} />

</View>


      {/* PROFILE */}

      <Image
        source={getPersonImage(contact)}
        style={styles.notificationProfileImage}
      />

      <Text style={styles.notificationName}>
        {contact?.name || 'SABI User'}
      </Text>

      <Text style={styles.notificationSubtitle}>
        Notification Setting
      </Text>


      {/* SETTINGS CARD */}

      <View style={styles.notificationCard}>
        <SettingsToggleRow
          icon="notifications-off-outline"
          title="Mute notifications"
          value={mute}
          onChange={setMute}
        />


        <Pressable
          style={styles.settingsRow}
          onPress={() => {
            Alert.alert(
              'Notification sound',
              'Sound selection will open here.'
            );
          }}
        >
          <Ionicons
            name="musical-note"
            size={29}
            color="#68137B"
          />

          <Text style={styles.settingsRowText}>
            Notification sound
          </Text>

          <Text style={styles.settingsRowRightText}>
            Default
          </Text>

          <Ionicons
            name="chevron-forward"
            size={20}
            color="#888888"
          />
        </Pressable>


        <SettingsToggleRow
          icon="chatbox-outline"
          title="Message notifications"
          value={messageNotifications}
          onChange={setMessageNotifications}
        />


        <SettingsToggleRow
          icon="call-outline"
          title="Call notifications"
          value={callNotifications}
          onChange={setCallNotifications}
          last
        />
      </View>
    </SafeAreaView>
  );
}
/* =====================================================
   SETTINGS TOGGLE ROW
===================================================== */
