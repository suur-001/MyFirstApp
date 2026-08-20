import React from 'react';
import { Image, Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAudioPlayer, useAudioPlayerStatus } from 'expo-audio';
import { formatDuration } from '../../utils/formatters';
import styles from '../../styles/styles';

export default function VoiceMessageBubble({
  item,
  profileImage,
}) {
  const player =
    useAudioPlayer(
      item.audioUri
    );

  const playerStatus =
    useAudioPlayerStatus(
      player
    );

  const waveform = [
    12, 27, 19, 35, 23, 31,
    16, 40, 25, 33, 18, 29,
    38, 20, 34, 25, 42, 28,
    19, 36, 24, 31, 16, 39,
    23, 32, 18, 27,
  ];

  const duration =
    playerStatus.duration ||
    (item.durationMillis || 0) /
      1000;

  const progress =
    duration > 0
      ? playerStatus.currentTime /
        duration
      : 0;

  function togglePlayback() {
    if (
      playerStatus.playing
    ) {
      player.pause();

      return;
    }

    if (
      playerStatus.didJustFinish
    ) {
      player.seekTo(0);
    }

    player.play();
  }

  return (
    <View
      style={
        styles.voiceMessageBubble
      }
    >
      <Image
        source={
          profileImage ||
          require(
            '../../assets/default-profile.png'
          )
        }
        style={
          styles.voiceMessageAvatar
        }
      />

      <Pressable
        onPress={
          togglePlayback
        }
        style={
          styles.voicePlayButton
        }
      >
        <Ionicons
          name={
            playerStatus.playing
              ? 'pause'
              : 'play'
          }
          size={24}
          color="#FFFFFF"
        />
      </Pressable>

      <View
        style={
          styles.voiceWaveArea
        }
      >
        <View
          style={
            styles.voiceWaveform
          }
        >
          {waveform.map(
            (
              barHeight,
              index
            ) => {
              const played =
                index /
                  waveform.length <
                progress;

              return (
                <View
                  key={index}
                  style={[
                    styles.voiceWaveBar,

                    {
                      height:
                        barHeight,
                    },

                    played &&
                      styles
                        .voiceWaveBarPlayed,
                  ]}
                />
              );
            }
          )}
        </View>

        <View
          style={
            styles.voiceDurationRow
          }
        >
          <Text
            style={
              styles.voiceDuration
            }
          >
            {formatDuration(
              item.durationMillis
            )}
          </Text>

          <Text
            style={
              styles.voiceMessageTime
            }
          >
            {item.time}
          </Text>

          <Ionicons
            name="checkmark-done"
            size={20}
            color="#FFFFFF"
          />
        </View>
      </View>

      <View
        style={
          styles.voiceBubbleTail
        }
      />
    </View>
  );
}

/* =====================================================
   SABI EMOJI PICKER
===================================================== */
