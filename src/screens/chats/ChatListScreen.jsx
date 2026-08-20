import React, { useState } from 'react';
import { FlatList, Image, Pressable, SafeAreaView, StatusBar, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import styles from '../../styles/styles';

export default function ChatListScreen({
  conversations,
  onOpenChat,
  onGroups,
  onCalls,
  onSettings,
}) {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');


  /* -----------------------------------------
     Convert conversation object to array
  ----------------------------------------- */

  const chatThreads = Object.values(
    conversations
  )
    .filter(
      (thread) =>
        thread.messages &&
        thread.messages.length > 0
    )
    .sort((a, b) => {
      const aLast =
        a.messages[
          a.messages.length - 1
        ];

      const bLast =
        b.messages[
          b.messages.length - 1
        ];

      return (
        bLast.createdAt -
        aLast.createdAt
      );
    });


  /* -----------------------------------------
     UNREAD COUNT
  ----------------------------------------- */

  const unreadTotal =
    chatThreads.reduce(
      (total, thread) =>
        total +
        (thread.unreadCount || 0),
      0
    );


  /* -----------------------------------------
     SEARCH + FILTER
  ----------------------------------------- */

  const filteredChats =
    chatThreads.filter((thread) => {
      const contact =
        thread.contact;

      const query =
        search.trim().toLowerCase();

      const matchesSearch =
        !query ||
        contact.name
          ?.toLowerCase()
          .includes(query) ||
        contact.username
          ?.toLowerCase()
          .includes(query) ||
        contact.phone
          ?.includes(query);

      if (!matchesSearch) {
        return false;
      }

      if (filter === 'unread') {
        return (
          (thread.unreadCount || 0) >
          0
        );
      }

      return true;
    });


  /* -----------------------------------------
     PROFILE IMAGE
  ----------------------------------------- */

  function getProfileImage(contact) {
    if (contact?.profileImage) {
      return {
        uri: contact.profileImage,
      };
    }

    return require(
      '../../assets/default-profile.png'
    );
  }


  /* -----------------------------------------
     RENDER CHAT
  ----------------------------------------- */

  function renderChat({ item }) {
    const contact =
      item.contact;

    const lastMessage =
      item.messages[
        item.messages.length - 1
      ];

    return (
      <Pressable
        style={styles.chatListRow}
        onPress={() =>
          onOpenChat(contact)
        }
      >

        {/* PROFILE PICTURE */}

        <View
          style={
            styles.chatListAvatarWrapper
          }
        >

          <Image
            source={
              getProfileImage(contact)
            }
            style={
              styles.chatListAvatar
            }
          />

          {contact.online && (
            <View
              style={
                styles.chatListOnlineDot
              }
            />
          )}

        </View>


        {/* NAME + LAST MESSAGE */}

        <View
          style={
            styles.chatListMainContent
          }
        >

          <Text
            style={styles.chatListName}
            numberOfLines={1}
          >
            {contact.name}
          </Text>


          <Text
            style={
              styles.chatListPreview
            }
            numberOfLines={1}
          >
            {lastMessage.sender ===
            'me'
              ? `You: ${lastMessage.text}`
              : lastMessage.text}
          </Text>

        </View>


        {/* TIME + UNREAD */}

        <View
          style={
            styles.chatListRight
          }
        >

          <Text
            style={
              styles.chatListTime
            }
          >
            {lastMessage.time}
          </Text>


          {(item.unreadCount || 0) >
            0 && (
            <View
              style={
                styles.chatUnreadBadge
              }
            >
              <Text
                style={
                  styles.chatUnreadText
                }
              >
                {item.unreadCount}
              </Text>
            </View>
          )}

        </View>

      </Pressable>
    );
  }


  return (
    <SafeAreaView
      style={styles.chatListScreen}
    >

      <StatusBar
        barStyle="dark-content"
        backgroundColor="#F8F2F9"
      />


      {/* TITLE */}

      <Text
        style={styles.chatListTitle}
      >
        Chats
      </Text>


      {/* SEARCH */}

      <View
        style={styles.chatListSearch}
      >

        <Ionicons
          name="search-outline"
          size={22}
          color="#A5A0A8"
        />

        <TextInput
          value={search}
          onChangeText={setSearch}
          placeholder=
            "Name, number, @username"
          placeholderTextColor=
            "#AAA6AC"
          style={
            styles.chatListSearchInput
          }
        />

      </View>


      {/* FILTERS */}

      <View
        style={
          styles.chatFilterRow
        }
      >

        <Pressable
          style={[
            styles.chatFilterButton,

            filter === 'all' &&
              styles.chatFilterActive,
          ]}
          onPress={() =>
            setFilter('all')
          }
        >
          <Text
            style={
              styles.chatFilterText
            }
          >
            All
          </Text>
        </Pressable>


        <Pressable
          style={[
            styles.chatFilterButton,

            filter === 'unread' &&
              styles.chatFilterActive,
          ]}
          onPress={() =>
            setFilter('unread')
          }
        >
          <Text
            style={
              styles.chatFilterText
            }
          >
            Unread {unreadTotal}
          </Text>
        </Pressable>


        <Pressable
          style={
            styles.chatFilterButton
          }
          onPress={onGroups}
        >
          <Text
            style={
              styles.chatFilterText
            }
          >
            Groups 0
          </Text>
        </Pressable>

      </View>


      {/* CHAT LIST */}

      <FlatList
        data={filteredChats}
        keyExtractor={(item) =>
          item.contact.id
        }
        renderItem={renderChat}
        showsVerticalScrollIndicator={
          false
        }
        contentContainerStyle={
          styles.chatListContent
        }
      />


      {/* BOTTOM NAVIGATION */}

      <View
        style={styles.bottomNavigation}
      >

        {/* CHAT */}

        <Pressable
          style={
            styles.bottomNavItem
          }
        >

          <View
            style={
              styles.activeNavCircle
            }
          >
            <Ionicons
              name="chatbubble-outline"
              size={23}
              color="#FFFFFF"
            />
          </View>

          <Text
            style={
              styles.activeNavText
            }
          >
            Chat
          </Text>

        </Pressable>


        {/* GROUPS */}

        <Pressable
          style={
            styles.bottomNavItem
          }
          onPress={onGroups}
        >

          <Ionicons
            name="people-outline"
            size={27}
            color="#68137B"
          />

          <Text
            style={
              styles.bottomNavText
            }
          >
            Groups
          </Text>

        </Pressable>


        {/* CALLS */}

        <Pressable
          style={
            styles.bottomNavItem
          }
          onPress={onCalls}
        >

          <Ionicons
            name="call-outline"
            size={26}
            color="#68137B"
          />

          <Text
            style={
              styles.bottomNavText
            }
          >
            Calls
          </Text>

        </Pressable>


        {/* SETTINGS */}

        <Pressable
          style={
            styles.bottomNavItem
          }
          onPress={onSettings}
        >

          <Ionicons
            name="settings-outline"
            size={26}
            color="#68137B"
          />

          <Text
            style={
              styles.bottomNavText
            }
          >
            Settings
          </Text>

        </Pressable>

      </View>

    </SafeAreaView>
  );
}
