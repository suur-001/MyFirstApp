import React, { useState } from 'react';
import { Alert } from 'react-native';

import SplashScreen from './screens/onboarding/SplashScreen';
import CommunityScreen from './screens/onboarding/CommunityScreen';
import PhoneNumberScreen from './screens/auth/PhoneNumberScreen';
import VerificationScreen from './screens/auth/VerificationScreen';
import ProfileSetupScreen from './screens/auth/ProfileSetupScreen';
import BirthDateScreen from './screens/auth/BirthDateScreen';
import ContactSyncScreen from './screens/contacts/ContactSyncScreen';
import ChatsScreen from './screens/chats/ChatsScreen';
import FindPeopleScreen from './screens/contacts/FindPeopleScreen';
import ConversationScreen from './screens/chats/ConversationScreen';
import ChatListScreen from './screens/chats/ChatListScreen';
import NewGroupParticipantsScreen from './screens/groups/NewGroupParticipantsScreen';
import NewGroupDetailsScreen from './screens/groups/NewGroupDetailsScreen';
import GroupCreatedScreen from './screens/groups/GroupCreatedScreen';
import GroupConversationScreen from './screens/groups/GroupConversationScreen';
import ContactProfileScreen from './screens/profile/ContactProfileScreen';
import AudioCallScreen from './screens/profile/AudioCallScreen';
import MessageSearchScreen from './screens/profile/MessageSearchScreen';
import ContactNotificationScreen from './screens/profile/ContactNotificationScreen';
import ConversationMediaScreen from './screens/profile/ConversationMediaScreen';
import StarredMessagesScreen from './screens/profile/StarredMessagesScreen';
import { mockContacts } from './data/mockContacts';


export default function App() {
  const [currentScreen, setCurrentScreen] = useState('splash');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [birthDate, setBirthDate] = useState(null);
  const [selectedContact, setSelectedContact] = useState(null);
  const [conversations, setConversations] = useState({});
    const [profile, setProfile] = useState({
    name: '',
    profileImage: null,
  });
  const [selectedGroupParticipants, setSelectedGroupParticipants] = useState([]);
  const [newGroupName, setNewGroupName] = useState('');
  const [newGroupImage, setNewGroupImage] = useState(null);
  const [createdGroup, setCreatedGroup] = useState(null);
  const [groupMessages, setGroupMessages] = useState([]);
  const [contactProfileReturnScreen, setContactProfileReturnScreen,
] = useState('conversation');
  const [mediaTab, setMediaTab] = useState('media');
  const [muteNotifications, setMuteNotifications] = useState(false);
  const [messageNotifications, setMessageNotifications] = useState(true);
  const [callNotifications, setCallNotifications] = useState(true);
  const [favouriteContacts, setFavouriteContacts] = useState([]);

function continueWithPhone(number) {
    setPhoneNumber(number);
    setCurrentScreen('verification');
  }

  function verifyCode(code) {
    console.log('Verification code:', code); 

    if (code.length !== 4) {
      Alert.alert(
        'Incomplete code',
        'Please enter the four-digit verification code.'
      );
      return;
    }

    setCurrentScreen('profile');
  }

  function completeProfile(profileData) {
  console.log(
    'Profile information:',
    profileData
  );

  // SAVE THE USER'S PROFILE
  setProfile(profileData);

  Alert.alert(
    'Profile created',
    `Welcome to SABI, ${profileData.name}!`
  );

  setCurrentScreen('birth');
}

  function completeBirthDate(date) {
  setBirthDate(date);

  console.log(
    'Date of birth:',
    date
  );

  setCurrentScreen('contacts');
}

function completeContactSync(contacts) {
  console.log(
    'Contacts synced:',
    contacts.length
  );

  setCurrentScreen('chats');
  Alert.alert(
    'Contacts synced',
    `${contacts.length} contacts were found on your device.`
  );
}

function skipContactSync() {
  console.log(
    'User skipped contact syncing'
  );

  setCurrentScreen('chats');

  Alert.alert(
    'Skipped',
    'You can sync your contacts later.'
  );
}

function sendMessageToContact(
  contact,
  newMessage
) {
  if (!contact) {
    return;
  }

  setConversations(
    (previousConversations) => {
      const existingConversation =
        previousConversations[
          contact.id
        ] || {
          contact: contact,

          messages: [],

          unreadCount: 0,
        };


      return {
        ...previousConversations,

        [contact.id]: {
          ...existingConversation,

          contact: contact,

          messages: [
            ...existingConversation.messages,
            newMessage,
          ],
        },
      };
    }
  );
}
function createNewGroup() {

  const group = {
    id:
      `group-${Date.now()}`,

    name:
      newGroupName.trim(),

    image:
      newGroupImage,

    participants:
      selectedGroupParticipants,

    createdAt:
      Date.now(),
  };


  setCreatedGroup(
    group
  );


  setGroupMessages(
    []
  );


  setCurrentScreen(
    'groupCreated'
  );
}

  if (currentScreen === 'splash') {
    return (
      <SplashScreen
        onFinish={() => setCurrentScreen('community')}
      />
    );
  }

  if (currentScreen === 'community') {
    return (
      <CommunityScreen
        onGetStarted={() => setCurrentScreen('phone')}
      />
    );
  }

  if (currentScreen === 'phone') {
    return (
      <PhoneNumberScreen
        onBack={() => setCurrentScreen('community')}
        onContinue={continueWithPhone}
      />
    );
  }

  if (currentScreen === 'verification') {
    return (
      <VerificationScreen
        phoneNumber={phoneNumber}
        onBack={() => setCurrentScreen('phone')}
        onContinue={verifyCode}
      />
    );
  }

  if (currentScreen === 'profile') {
    return (
      <ProfileSetupScreen
        onBack={() => setCurrentScreen('verification')}
        onContinue={completeProfile}
      />
    );
  }

  if (currentScreen === 'birth') {
  return (
    <BirthDateScreen
      onBack={() =>
        setCurrentScreen('profile')
      }
      onContinue={completeBirthDate}
    />
  );
}

if (currentScreen === 'contacts') {
  return (
    <ContactSyncScreen
      onBack={() =>
        setCurrentScreen('birth')
      }
      onSynced={completeContactSync}
      onSkip={skipContactSync}
    />
  );
}

if (currentScreen === 'chats') {
  return (
    <ChatsScreen
      onStartChatting={() =>
        setCurrentScreen('findPeople')
      }
    />
  );
}

if (currentScreen === 'findPeople') {
  return (
    <FindPeopleScreen

      onSelectContact={(contact) => {

        setSelectedContact(
          contact
        );

        setCurrentScreen(
          'conversation'
        );

      }}


      onNewGroup={() => {

  setSelectedGroupParticipants(
    []
  );

  setNewGroupName(
    ''
  );

  setNewGroupImage(
    null
  );

  setCurrentScreen(
    'groupParticipants'
  );

}}


      onNewContact={() => {
        Alert.alert(
          'New contact',
          'The add contact screen will open here.'
        );
      }}

    />
  );
}

if (
  currentScreen ===
  'conversation'
) {
  const conversation =
    conversations[
      selectedContact?.id
    ];

  return (
    <ConversationScreen
      contact={
        selectedContact
      }

      contacts={
        mockContacts
      }

      messages={
        conversation?.messages ||
        []
      }

      onSendMessage={(
        newMessage
      ) => {
        sendMessageToContact(
          selectedContact,
          newMessage
        );
      }}

      onBack={() =>
        setCurrentScreen(
          'chatList'
        )
      }

      onCall={() => {
        Alert.alert(
          'SABI Call',
          `Start a call with ${selectedContact?.name}?`
        );
      }}

     onViewProfile={() => {
  setContactProfileReturnScreen(
    'conversation'
  );

  setCurrentScreen(
    'contactProfile'
  );
}}

      onStartContactChat={(
        person
      ) => {
        setSelectedContact(
          person
        );

        setCurrentScreen(
          'conversation'
        );
      }}

      myProfileImage={
        profile?.profileImage
          ? {
              uri:
                profile.profileImage,
            }
          : require('./assets/default-profile.png')
      }
    />
  );
}

if (
  currentScreen ===
  'chatList'
) {
  return (
    <ChatListScreen

      conversations={
        conversations
      }


      onOpenChat={(
        contact
      ) => {

        setSelectedContact(
          contact
        );

        setCurrentScreen(
          'conversation'
        );

      }}


      onGroups={() => {

        Alert.alert(
          'Groups',
          'Groups screen will open here.'
        );

      }}


      onCalls={() => {

        Alert.alert(
          'Calls',
          'Calls screen will open here.'
        );

      }}


      onSettings={() => {

        Alert.alert(
          'Settings',
          'Settings screen will open here.'
        );

      }}

    />
  );
}
if (
  currentScreen ===
  'groupParticipants'
) {
  return (
    <NewGroupParticipantsScreen

      contacts={
        mockContacts
      }

      selectedParticipants={
        selectedGroupParticipants
      }

      setSelectedParticipants={
        setSelectedGroupParticipants
      }

      onClose={() =>
        setCurrentScreen(
          'findPeople'
        )
      }

      onNext={() =>
        setCurrentScreen(
          'groupDetails'
        )
      }

    />
  );
}
if (
  currentScreen ===
  'groupDetails'
) {
  return (
    <NewGroupDetailsScreen

      participants={
        selectedGroupParticipants
      }

      setParticipants={
        setSelectedGroupParticipants
      }

      groupName={
        newGroupName
      }

      setGroupName={
        setNewGroupName
      }

      groupImage={
        newGroupImage
      }

      setGroupImage={
        setNewGroupImage
      }

      onBack={() =>
        setCurrentScreen(
          'groupParticipants'
        )
      }

      onAddMore={() =>
        setCurrentScreen(
          'groupParticipants'
        )
      }

      onCreateGroup={
        createNewGroup
      }

    />
  );
}
if (
  currentScreen ===
  'groupCreated'
) {
  return (
    <GroupCreatedScreen

      group={
        createdGroup
      }

      onStartChatting={() =>
        setCurrentScreen(
          'groupConversation'
        )
      }

    />
  );
}
if (
  currentScreen ===
  'groupConversation'
) {
  return (
    <GroupConversationScreen

      group={
        createdGroup
      }

      messages={
        groupMessages
      }

      onSendMessage={(
        newMessage
      ) => {

        setGroupMessages(
          (previous) => [
            ...previous,
            newMessage,
          ]
        );

      }}

      onBack={() =>
        setCurrentScreen(
          'chatList'
        )
      }

    />
  );
}
if (
  currentScreen ===
  'contactProfile'
) {
  const conversation =
    conversations[
      selectedContact?.id
    ];

  const contactMessages =
    conversation?.messages ||
    [];


  const commonGroups =
    createdGroup &&
    createdGroup.participants
      ?.some(
        (person) =>
          person.id ===
          selectedContact?.id
      )
      ? [createdGroup]
      : [];


  const isFavourite =
    favouriteContacts.includes(
      selectedContact?.id
    );


  return (
    <ContactProfileScreen

      contact={
        selectedContact
      }

      messages={
        contactMessages
      }

      commonGroups={
        commonGroups
      }

      isFavourite={
        isFavourite
      }


      onBack={() => {
  setCurrentScreen('conversation');
}}


      onAudio={() =>
        setCurrentScreen(
          'audioCall'
        )
      }


      onSearch={() =>
        setCurrentScreen(
          'messageSearch'
        )
      }


      onNotifications={() =>
        setCurrentScreen(
          'contactNotifications'
        )
      }


      onMedia={() => {
        setMediaTab(
          'media'
        );

        setCurrentScreen(
          'conversationMedia'
        );
      }}


      onStarred={() =>
        setCurrentScreen(
          'starredMessages'
        )
      }


      /* =================================
         THIS CONNECTS TO YOUR EXISTING
         NEW GROUP FLOW
      ================================= */

      onCreateGroup={() => {

        setSelectedGroupParticipants(
          [
            selectedContact,
          ]
        );

        setNewGroupName('');

        setNewGroupImage(
          null
        );

        setCurrentScreen(
          'groupParticipants'
        );

      }}


      onOpenGroup={(
        group
      ) => {
        setCreatedGroup(
          group
        );

        setCurrentScreen(
          'groupConversation'
        );
      }}


      onToggleFavourite={() => {

        setFavouriteContacts(
          (previous) => {

            if (
              previous.includes(
                selectedContact.id
              )
            ) {
              return previous.filter(
                (id) =>
                  id !==
                  selectedContact.id
              );
            }

            return [
              ...previous,
              selectedContact.id,
            ];

          }
        );

      }}


      onClearChat={() => {

        setConversations(
          (previous) => ({
            ...previous,

            [selectedContact.id]:
              {
                ...previous[
                  selectedContact.id
                ],

                messages: [],
              },
          })
        );

        setCurrentScreen(
          'conversation'
        );

      }}

    />
  );
}
if (
  currentScreen ===
  'audioCall'
) {
  return (
    <AudioCallScreen
      contact={
        selectedContact
      }

      onEndCall={() =>
        setCurrentScreen(
          'contactProfile'
        )
      }
    />
  );
}
if (
  currentScreen ===
  'messageSearch'
) {
  const messages =
    conversations[
      selectedContact?.id
    ]?.messages || [];


  return (
    <MessageSearchScreen
      contact={
        selectedContact
      }

      messages={
        messages
      }

      onBack={() =>
        setCurrentScreen(
          'contactProfile'
        )
      }

      onOpenMessage={() =>
        setCurrentScreen(
          'conversation'
        )
      }
    />
  );
}
if (
  currentScreen ===
  'contactNotifications'
) {
  return (
    <ContactNotificationScreen
      contact={
        selectedContact
      }

      mute={
        muteNotifications
      }

      setMute={
        setMuteNotifications
      }

      messageNotifications={
        messageNotifications
      }

      setMessageNotifications={
        setMessageNotifications
      }

      callNotifications={
        callNotifications
      }

      setCallNotifications={
        setCallNotifications
      }

      onBack={() =>
        setCurrentScreen(
          'contactProfile'
        )
      }
    />
  );
}
if (
  currentScreen ===
  'conversationMedia'
) {
  const messages =
    conversations[
      selectedContact?.id
    ]?.messages || [];


  return (
    <ConversationMediaScreen
      messages={
        messages
      }

      initialTab={
        mediaTab
      }

      onBack={() =>
        setCurrentScreen(
          'contactProfile'
        )
      }
    />
  );
}
if (
  currentScreen ===
  'starredMessages'
) {
  const messages =
    conversations[
      selectedContact?.id
    ]?.messages || [];


  return (
    <StarredMessagesScreen
      contact={
        selectedContact
      }

      messages={
        messages
      }

      onBack={() =>
        setCurrentScreen(
          'contactProfile'
        )
      }

      onOpenMessage={() =>
        setCurrentScreen(
          'conversation'
        )
      }
    />
  );
}
  return null;
}
