import React from 'react';
import { ImageBackground, Pressable, Share, StatusBar, Text, View } from 'react-native';
import styles from '../../styles/styles';

export default function ChatsScreen({
  onStartChatting,
}) {
  async function handleInviteFriend() {
    try {
      await Share.share({
        message:
          'Join me on SABI! Let’s chat and connect.',
      });
    } catch (error) {
      console.log('Share error:', error);
    }
  }

  return (
    <ImageBackground
      source={require('../../assets/empty-chat.png')}
      style={styles.chatsBackground}
      resizeMode="cover"
    >
      <StatusBar
        barStyle="dark-content"
        backgroundColor="transparent"
        translucent
      />

      {/* CHATS TITLE */}

      <Text style={styles.chatsPageTitle}>
        Chats
      </Text>


      {/* EMPTY INBOX TEXT */}

      <View style={styles.emptyChatContent}>
        <Text style={styles.emptyChatTitle}>
          Your inbox is empty
        </Text>

        <Text style={styles.emptyChatDescription}>
          Pick a person from left menu
          {'\n'}
          and start your conversation
        </Text>


        {/* START CHATTING */}

        <Pressable
          style={({ pressed }) => [
            styles.startChatButton,
            pressed && styles.buttonPressed,
          ]}
          onPress={onStartChatting}
        >
          <Text style={styles.startChatButtonText}>
            Start chatting
          </Text>
        </Pressable>


        {/* INVITE A FRIEND */}

        <Pressable
          style={styles.inviteFriendButton}
          onPress={handleInviteFriend}
        >
          <Text style={styles.inviteFriendText}>
            Invite a friend
          </Text>
        </Pressable>
      </View>

    </ImageBackground>
  );
}
