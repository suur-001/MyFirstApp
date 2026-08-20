import React, { useState } from 'react';
import { FlatList, Image, ImageBackground, KeyboardAvoidingView, Platform, Pressable, StatusBar, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import styles from '../../styles/styles';

export default function GroupConversationScreen({
  group,
  messages,
  onSendMessage,
  onBack,
}) {
  const [message, setMessage] =
    useState('');


  function getCurrentTime() {
    return new Date()
      .toLocaleTimeString(
        'en-US',
        {
          hour: 'numeric',
          minute: '2-digit',
          hour12: true,
        }
      )
      .toLowerCase();
  }


  function sendMessage() {
    const cleanMessage =
      message.trim();


    if (!cleanMessage) {
      return;
    }


    onSendMessage({
      id:
        Date.now().toString(),

      sender:
        'me',

      type:
        'text',

      text:
        cleanMessage,

      time:
        getCurrentTime(),

      createdAt:
        Date.now(),

      status:
        'sent',
    });


    setMessage('');
  }


  const participantNames =
    group.participants
      .slice(0, 3)
      .map(
        (person) =>
          person.name
      )
      .join(', ');


  return (
    <View
      style={
        styles.groupConversationScreen
      }
    >

      <StatusBar
        barStyle="dark-content"
        backgroundColor="#FFFFFF"
      />


      <KeyboardAvoidingView
        style={{
          flex: 1,
        }}
        behavior={
          Platform.OS ===
          'ios'
            ? 'padding'
            : 'height'
        }
      >

        {/* HEADER */}

        <View
          style={
            styles.groupConversationHeader
          }
        >

          <Pressable
            onPress={
              onBack
            }
            style={
              styles.groupConversationBack
            }
          >
            <Ionicons
              name="chevron-back"
              size={30}
              color="#111111"
            />
          </Pressable>


          <View
            style={
              styles.groupConversationAvatar
            }
          >

            {group.image ? (

              <Image
                source={{
                  uri:
                    group.image,
                }}
                style={
                  styles.groupConversationAvatarImage
                }
              />

            ) : (

              <Ionicons
                name="people"
                size={35}
                color="#68137B"
              />

            )}

          </View>


          <View
            style={
              styles.groupConversationInfo
            }
          >

            <Text
              style={
                styles.groupConversationName
              }
            >
              {group.name}
            </Text>


            <Text
              numberOfLines={1}
              style={
                styles.groupConversationMembers
              }
            >
              {participantNames}
              {group.participants.length >
              3
                ? '.....'
                : ''}
            </Text>

          </View>


          <Pressable>
            <Ionicons
              name="call"
              size={28}
              color="#68137B"
            />
          </Pressable>

        </View>


        {/* CHAT */}

        <ImageBackground
          source={require(
            '../../assets/chat-background.png'
          )}
          style={
            styles.groupConversationBackground
          }
          resizeMode="cover"
        >

          <View
            style={
              styles.chatDateBadge
            }
          >
            <Text
              style={
                styles.chatDateText
              }
            >
              Today
            </Text>
          </View>


          <FlatList
            data={
              messages
            }
            keyExtractor={(
              item
            ) =>
              item.id
            }
            contentContainerStyle={
              styles.groupMessageList
            }
            renderItem={({
              item,
            }) => (
              <View
                style={
                  styles.groupMyMessageRow
                }
              >

                <View
                  style={
                    styles.groupMyMessageBubble
                  }
                >

                  <Text
                    style={
                      styles.groupMyMessageText
                    }
                  >
                    {item.text}
                  </Text>


                  <View
                    style={
                      styles.groupMessageMeta
                    }
                  >
                    <Text
                      style={
                        styles.groupMessageTime
                      }
                    >
                      {item.time}
                    </Text>

                    <Ionicons
                      name="checkmark-done"
                      size={19}
                      color="#E7D5EA"
                    />
                  </View>

                </View>

              </View>
            )}
          />

        </ImageBackground>


        {/* COMPOSER */}

        <View
          style={
            styles.groupComposer
          }
        >

          <Pressable>
            <Ionicons
              name="add"
              size={34}
              color="#111111"
            />
          </Pressable>


          <View
            style={
              styles.groupComposerInput
            }
          >

            <TextInput
              value={
                message
              }
              onChangeText={
                setMessage
              }
              style={
                styles.groupComposerTextInput
              }
              multiline
            />


            <Ionicons
              name="happy-outline"
              size={24}
              color="#111111"
            />

          </View>


          {message
            .trim()
            .length === 0 && (
            <Ionicons
              name="mic"
              size={28}
              color="#68137B"
            />
          )}


          <Pressable
            style={
              styles.groupComposerSend
            }
            onPress={
              sendMessage
            }
          >
            <Ionicons
              name="send"
              size={23}
              color="#FFFFFF"
            />
          </Pressable>

        </View>

      </KeyboardAvoidingView>

    </View>
  );
}

/* =====================================================
   PERSON PROFILE IMAGE HELPER
===================================================== */
