import React from 'react';
import { FlatList, Image, Pressable, SafeAreaView, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { getPersonImage } from '../../utils/contactImages';
import styles from '../../styles/styles';

export default function StarredMessagesScreen({
  contact,
  messages,
  onBack,
  onOpenMessage,
}) {
  const starred =
    messages.filter(
      (item) =>
        item.starred
    );


  return (
    <SafeAreaView
      style={
        styles.starredScreen
      }
    >
      <View
        style={
          styles.starredHeader
        }
      >
        <Pressable
          onPress={onBack}
        >
          <Ionicons
            name="arrow-back"
            size={30}
            color="#68137B"
          />
        </Pressable>

        <Text
          style={
            styles.starredTitle
          }
        >
          Starred Messages
        </Text>

        <View
          style={{
            width: 30,
          }}
        />
      </View>


      <Text
        style={
          styles.starredHelp
        }
      >
        Tapping a message takes you to the conversation
      </Text>


      <FlatList
        data={starred}
        keyExtractor={(
          item
        ) => item.id}
        contentContainerStyle={
          styles.starredList
        }
        renderItem={({
          item,
        }) => (
          <Pressable
            style={
              styles.starredCard
            }
            onPress={() =>
              onOpenMessage(
                item
              )
            }
          >
            <View
              style={
                styles.starredTopRow
              }
            >
              <Image
                source={
                  item.sender ===
                  'me'
                    ? require(
                        '../../assets/default-profile.png'
                      )
                    : getPersonImage(
                        contact
                      )
                }
                style={
                  styles.starredAvatar
                }
              />

              <View
                style={{
                  flex: 1,
                }}
              >
                <Text
                  style={
                    styles.starredSender
                  }
                >
                  {item.sender ===
                  'me'
                    ? 'You'
                    : contact.name}
                </Text>

                <Text
                  style={
                    styles.starredDate
                  }
                >
                  {item.time}
                </Text>
              </View>

              <Ionicons
                name="star"
                size={34}
                color="#5e1470"
              />
            </View>

            {item.type ===
            'text' ? (
              <Text
                style={
                  styles.starredMessage
                }
              >
                {item.text}
              </Text>
            ) : (
              <Text
                style={
                  styles.starredMessage
                }
              >
                [
                {item.type}
                ]
              </Text>
            )}
          </Pressable>
        )}
        ListEmptyComponent={
          <Text
            style={
              styles.emptyDataText
            }
          >
            You haven't starred any messages in this chat yet.
          </Text>
        }
      />
    </SafeAreaView>
  );
}
/* =====================================================
   CONTACT NOTIFICATION SETTINGS
===================================================== */
