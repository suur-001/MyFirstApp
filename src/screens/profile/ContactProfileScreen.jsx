import React from 'react';
import { Alert, Image, Pressable, SafeAreaView, ScrollView, Share, StatusBar, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { getPersonImage } from '../../utils/contactImages';
import ProfileAction from '../../components/profile/ProfileAction';
import ProfileTextAction from '../../components/profile/ProfileTextAction';
import styles from '../../styles/styles';

export default function ContactProfileScreen({
  contact,
  messages = [],
  commonGroups = [],
  isFavourite,
  onBack,
  onAudio,
  onSearch,
  onNotifications,
  onMedia,
  onStarred,
  onCreateGroup,
  onOpenGroup,
  onToggleFavourite,
  onClearChat,
  onSendMessage,
}) {
  async function shareContact() {
    try {
      await Share.share({
        message:
          `${contact?.name}\n${contact?.phone || ''}\n${contact?.username || ''}`,
      });
    } catch (error) {
      console.log(
        'Share contact:',
        error
      );
    }
  }


  async function exportChat() {
    const chatText =
      messages
        .map((item) => {
          if (item.type === 'text') {
            return `${item.sender === 'me' ? 'You' : contact.name}: ${item.text}`;
          }

          if (item.type === 'images') {
            return `${
              item.sender === 'me'
                ? 'You'
                : contact.name
            }: [Photo]`;
          }

          if (item.type === 'voice') {
            return `${
              item.sender === 'me'
                ? 'You'
                : contact.name
            }: [Voice note]`;
          }

          if (item.type === 'file') {
            return `${
              item.sender === 'me'
                ? 'You'
                : contact.name
            }: [File: ${item.file?.name || 'File'}]`;
          }

          return '';
        })
        .filter(Boolean)
        .join('\n');


    await Share.share({
      message:
        chatText ||
        `Conversation with ${contact?.name}`,
    });
  }


  return (
    <SafeAreaView
      style={
        styles.contactProfileScreen
      }
    >
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#FBF5FC"
      />


      <ScrollView
        showsVerticalScrollIndicator={
          false
        }
        contentContainerStyle={
          styles.contactProfileScroll
        }
      >
        {/* BACK */}

        <Pressable
          style={
            styles.contactProfileBack
          }
          onPress={onBack}
        >
          <Ionicons
            name="chevron-back"
            size={31}
            color="#68137B"
          />
        </Pressable>


        {/* PROFILE */}

        <Image
          source={
            getPersonImage(
              contact
            )
          }
          style={
            styles.contactProfileLargeImage
          }
        />

        <Text
          style={
            styles.contactProfileName
          }
        >
          {contact?.name}
        </Text>

        <Text
          style={
            styles.contactProfileLastSeen
          }
        >
          {contact?.online
            ? 'Online'
            : contact?.lastSeen ||
              'Offline'}
        </Text>


        {/* TOP ACTIONS */}

        <View
          style={
            styles.contactProfileActions
          }
        >
          <ProfileAction
            icon="call-outline"
            title="Audio"
            onPress={onAudio}
          />

          <ProfileAction
            icon="search-outline"
            title="Search"
            onPress={onSearch}
          />

          <ProfileAction
            icon="notifications-outline"
            title="Notification"
            onPress={
              onNotifications
            }
          />
        </View>


        {/* MEDIA + STARRED */}

        <View
          style={
            styles.contactProfileCard
          }
        >
          <Pressable
            style={
              styles.profileMenuRow
            }
            onPress={onMedia}
          >
            <Ionicons
              name="image-outline"
              size={28}
              color="#68137B"
            />

            <Text
              style={
                styles.profileMenuText
              }
            >
              Media, link and docs
            </Text>

            <Text
              style={
                styles.profileMenuCount
              }
            >
              {
                messages.filter(
                  (item) =>
                    item.type ===
                      'images' ||
                    item.type ===
                      'file'
                ).length
              }
            </Text>

            <Ionicons
              name="chevron-forward"
              size={24}
              color="#C5BEC6"
            />
          </Pressable>


          <Pressable
            style={[
              styles.profileMenuRow,
              styles.profileMenuRowNoBorder,
            ]}
            onPress={onStarred}
          >
            <Ionicons
              name="star-outline"
              size={30}
              color="#68137B"
            />

            <Text
              style={
                styles.profileMenuText
              }
            >
              Starred messages
            </Text>

            <Text
              style={
                styles.profileMenuCount
              }
            >
              {
                messages.filter(
                  (item) =>
                    item.starred
                ).length
              }
            </Text>

            <Ionicons
              name="chevron-forward"
              size={24}
              color="#C5BEC6"
            />
          </Pressable>
        </View>


        {/* GROUPS IN COMMON */}

        <Text
          style={
            styles.groupCommonTitle
          }
        >
          {commonGroups.length}{' '}
          {commonGroups.length === 1
            ? 'Group'
            : 'Groups'}{' '}
          in Common
        </Text>


        <View
          style={
            styles.contactProfileCard
          }
        >
          {/* CREATE GROUP WITH CONTACT */}

          <Pressable
            style={
              styles.commonGroupRow
            }
            onPress={
              onCreateGroup
            }
          >
            <View
              style={
                styles.createGroupProfileIcon
              }
            >
              <Ionicons
                name="add"
                size={30}
                color="#111111"
              />
            </View>

            <Text
              style={
                styles.commonGroupName
              }
            >
              Create Group with{' '}
              {contact?.name}
            </Text>
          </Pressable>


          {/* REAL COMMON GROUPS */}

          {commonGroups.map(
            (group) => (
              <Pressable
                key={group.id}
                style={
                  styles.commonGroupRow
                }
                onPress={() =>
                  onOpenGroup(group)
                }
              >
                <View
                  style={
                    styles.commonGroupAvatar
                  }
                >
                  {group.image ? (
                    <Image
                      source={{
                        uri: group.image,
                      }}
                      style={
                        styles.commonGroupAvatarImage
                      }
                    />
                  ) : (
                    <Ionicons
                      name="people"
                      size={27}
                      color="#FFFFFF"
                    />
                  )}
                </View>

                <View
                  style={{
                    flex: 1,
                  }}
                >
                  <Text
                    style={
                      styles.commonGroupName
                    }
                  >
                    {group.name}
                  </Text>

                  <Text
                    numberOfLines={1}
                    style={
                      styles.commonGroupMembers
                    }
                  >
                    {group.participants
                      .map(
                        (person) =>
                          person.name
                      )
                      .join(', ')}
                  </Text>
                </View>

                <Ionicons
                  name="chevron-forward"
                  size={23}
                  color="#C6C1C7"
                />
              </Pressable>
            )
          )}
        </View>


        {/* ACTION LIST */}

        <View
          style={
            styles.contactProfileCard
          }
        >
          <ProfileTextAction
            title="Share Contact"
            onPress={
              shareContact
            }
          />

          <ProfileTextAction
            title={
              isFavourite
                ? 'Remove from Favourites'
                : 'Add to Favourites'
            }
            onPress={
              onToggleFavourite
            }
          />

          <ProfileTextAction
            title="Add to list"
            onPress={() =>
              Alert.alert(
                'Add to list',
                'List selection will open here.'
              )
            }
          />

          <ProfileTextAction
            title="Export Chat"
            onPress={
              exportChat
            }
          />

          <ProfileTextAction
            title="Clear Chat"
            danger
            last
            onPress={() => {
              Alert.alert(
                'Clear chat?',
                `Clear all messages with ${contact?.name}?`,
                [
                  {
                    text: 'Cancel',
                    style: 'cancel',
                  },

                  {
                    text: 'Clear',
                    style:
                      'destructive',
                    onPress:
                      onClearChat,
                  },
                ]
              );
            }}
          />
        </View>


        <View
          style={
            styles.contactProfileCard
          }
        >
          <ProfileTextAction
            title={`Block ${contact?.name}`}
            danger
            onPress={() =>
              Alert.alert(
                'Block contact',
                `Block ${contact?.name}?`
              )
            }
          />

          <ProfileTextAction
            title={`Report ${contact?.name}`}
            danger
            last
            onPress={() =>
              Alert.alert(
                'Report contact',
                `Report ${contact?.name}?`
              )
            }
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
