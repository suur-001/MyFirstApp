import React, { useEffect, useState } from 'react';
import { Alert, Image, ImageBackground, Pressable, StatusBar, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { getPersonImage } from '../../utils/contactImages';
import CallAction from '../../components/profile/CallAction';
import styles from '../../styles/styles';

export default function AudioCallScreen({
  contact,
  onEndCall,
}) {
  const [seconds, setSeconds] =
    useState(0);

  const [muted, setMuted] =
    useState(false);

  const [speaker, setSpeaker] =
    useState(false);


  React.useEffect(() => {
    const timer =
      setInterval(() => {
        setSeconds(
          (previous) =>
            previous + 1
        );
      }, 1000);

    return () =>
      clearInterval(timer);
  }, []);


  function callTime() {
    const minutes =
      Math.floor(
        seconds / 60
      );

    const secs =
      seconds % 60;

    return `${minutes
      .toString()
      .padStart(
        2,
        '0'
      )}:${secs
      .toString()
      .padStart(
        2,
        '0'
      )}`;
  }


  return (
    <ImageBackground
      source={require(
        '../../assets/chat-background.png'
      )}
      style={
        styles.audioCallScreen
      }
      resizeMode="cover"
    >
      <StatusBar
        barStyle="dark-content"
        backgroundColor="transparent"
        translucent
      />


      <View
        style={
          styles.encryptionBadge
        }
      >
        <Ionicons
          name="lock-closed-outline"
          size={18}
          color="#625A64"
        />

        <Text
          style={
            styles.encryptionText
          }
        >
          End-to-end encrypted
        </Text>
      </View>


      <Image
        source={
          getPersonImage(
            contact
          )
        }
        style={
          styles.callProfileImage
        }
      />


      <Text
        style={
          styles.callContactName
        }
      >
        {contact?.name}
      </Text>


      <View
        style={
          styles.callTimerRow
        }
      >
        <View
          style={
            styles.callConnectedDot
          }
        />

        <Text
          style={
            styles.callTimer
          }
        >
          {callTime()}
        </Text>
      </View>


      <View
        style={
          styles.callActionsRow
        }
      >
        <CallAction
          icon={
            muted
              ? 'mic-off'
              : 'mic-outline'
          }
          label="Mute"
          active={muted}
          onPress={() =>
            setMuted(
              !muted
            )
          }
        />

        <CallAction
          icon="volume-high"
          label="Speaker"
          active={speaker}
          onPress={() =>
            setSpeaker(
              !speaker
            )
          }
        />

        <CallAction
          icon="keypad"
          label="Keypad"
          onPress={() =>
            Alert.alert(
              'Keypad'
            )
          }
        />

        <CallAction
          icon="person-add-outline"
          label="Add"
          onPress={() =>
            Alert.alert(
              'Add participant'
            )
          }
        />
      </View>


      <Pressable
        style={
          styles.endCallButton
        }
        onPress={
          onEndCall
        }
      >
        <Ionicons
          name="call"
          size={37}
          color="#FFFFFF"
          style={{
            transform: [
              {
                rotate:
                  '135deg',
              },
            ],
          }}
        />
      </Pressable>
    </ImageBackground>
  );
}
