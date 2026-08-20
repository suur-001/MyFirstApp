import React from 'react';
import { Pressable, SafeAreaView, Share, StatusBar, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import styles from '../../styles/styles';

export default function GroupCreatedScreen({
  group,
  onStartChatting,
}) {


  async function shareInvite() {
    try {
      await Share.share({
        message:
          `Join my SABI group "${group.name}".`,
      });

    } catch (error) {
      console.log(
        'Invite share error:',
        error
      );
    }
  }


  return (
    <SafeAreaView
      style={
        styles.groupCreatedScreen
      }
    >

      <StatusBar
        barStyle="dark-content"
        backgroundColor="#FBF5FC"
      />


      <View
        style={
          styles.groupCreatedContent
        }
      >

        {/* SUCCESS ARTWORK */}

        <View
          style={
            styles.groupSuccessArtwork
          }
        >

          <View
            style={
              styles.groupSuccessPeopleCircle
            }
          >
            <Ionicons
              name="people"
              size={92}
              color="#FFFFFF"
            />
          </View>


          <View
            style={
              styles.groupSuccessCheck
            }
          >
            <Ionicons
              name="checkmark"
              size={52}
              color="#FFFFFF"
            />
          </View>

        </View>


        <Text
          style={
            styles.groupCreatedTitle
          }
        >
          {group.name} Created
        </Text>


        <Text
          style={
            styles.groupCreatedDescription
          }
        >
          You can now start messaging your{' '}
          {group.participants.length}{' '}
          participants.
        </Text>


        <Pressable
          style={
            styles.startGroupChatButton
          }
          onPress={
            onStartChatting
          }
        >

          <Ionicons
            name="chatbubble"
            size={21}
            color="#FFFFFF"
          />

          <Text
            style={
              styles.startGroupChatText
            }
          >
            Start Chatting
          </Text>

        </Pressable>


        <Pressable
          style={
            styles.shareGroupInviteButton
          }
          onPress={
            shareInvite
          }
        >

          <Ionicons
            name="link-outline"
            size={25}
            color="#68137B"
          />

          <Text
            style={
              styles.shareGroupInviteText
            }
          >
            Share Invite Link
          </Text>

        </Pressable>

      </View>

    </SafeAreaView>
  );
}
/* =====================================================
   GROUP CONVERSATION
===================================================== */
