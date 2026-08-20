import React, { useRef, useState } from 'react';
import { Alert, FlatList, Image, ImageBackground, KeyboardAvoidingView, Platform, Modal, Pressable, SafeAreaView, SectionList, StatusBar, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import * as Contacts from 'expo-contacts';
import * as MediaLibrary from 'expo-media-library';
import * as DocumentPicker from 'expo-document-picker';
import { AudioModule, RecordingPresets, setAudioModeAsync, useAudioRecorder, useAudioRecorderState } from 'expo-audio';
import { formatBytes, formatDuration } from '../../utils/formatters';
import { getContactImage } from '../../utils/contactImages';
import AttachmentOption from '../../components/chat/AttachmentOption';
import VoiceMessageBubble from '../../components/chat/VoiceMessageBubble';
import EmojiPicker from '../../components/common/EmojiPicker';
import styles from '../../styles/styles';

export default function ConversationScreen({
  contact,
  messages = [],
  contacts = [],
  onSendMessage,
  onBack,
  onCall,
  onViewProfile,
  onStartContactChat,
  myProfileImage,
}) {
  const [message, setMessage] =
    useState('');

    const [
  chatEmojiVisible,
  setChatEmojiVisible,
] = useState(false);

  const listRef =
    useRef(null);


  /* =====================================================
     ATTACHMENTS
  ===================================================== */

  const [
    attachmentVisible,
    setAttachmentVisible,
  ] = useState(false);

  const [
    galleryVisible,
    setGalleryVisible,
  ] = useState(false);

  const [
    fileVisible,
    setFileVisible,
  ] = useState(false);

  const [
    contactPickerVisible,
    setContactPickerVisible,
  ] = useState(false);

  const [
    contactInfoVisible,
    setContactInfoVisible,
  ] = useState(false);

  const [
    selectedSharedContact,
    setSelectedSharedContact,
  ] = useState(null);


  /* =====================================================
     GALLERY
  ===================================================== */

  const [
    galleryAssets,
    setGalleryAssets,
  ] = useState([]);

  const [
    selectedImages,
    setSelectedImages,
  ] = useState([]);

  const [
    imageCaption,
    setImageCaption,
  ] = useState('');


  /* =====================================================
     CONTACT PICKER
  ===================================================== */

  const [
    contactSearch,
    setContactSearch,
  ] = useState('');

  const contactSectionRef =
    useRef(null);


  /* =====================================================
     AUDIO
  ===================================================== */

  const audioRecorder =
    useAudioRecorder(
      RecordingPresets.HIGH_QUALITY
    );

  const recorderState =
    useAudioRecorderState(
      audioRecorder,
      100
    );

function insertChatEmoji(emoji) {
  setMessage(
    (previousMessage) =>
      previousMessage + emoji
  );
}

  /* =====================================================
     GENERIC HELPERS
  ===================================================== */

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


  function scrollToBottom() {
    setTimeout(() => {
      listRef.current
        ?.scrollToEnd({
          animated: true,
        });
    }, 120);
  }


  /* =====================================================
     NORMAL TEXT MESSAGE
  ===================================================== */

  function handleSendMessage() {
    const cleanMessage =
      message.trim();

    if (!cleanMessage) {
      return;
    }

    onSendMessage({
      id:
        Date.now().toString(),

      sender: 'me',

      type: 'text',

      text: cleanMessage,

      time:
        getCurrentTime(),

      createdAt:
        Date.now(),

      status: 'sent',
    });

    setMessage('');

    scrollToBottom();
  }


  /* =====================================================
     OPEN ATTACHMENT MENU
  ===================================================== */

  function openAttachmentMenu() {
    setAttachmentVisible(
      true
    );
  }


  /* =====================================================
     GALLERY
  ===================================================== */

  async function openGallery() {
    try {
      setAttachmentVisible(
        false
      );

      setFileVisible(false);

      const permission =
        await MediaLibrary
          .requestPermissionsAsync();

      if (
        !permission.granted &&
        permission
          .accessPrivileges !==
          'limited'
      ) {
        Alert.alert(
          'Photos permission',
          'Please allow SABI to access your gallery.'
        );

        return;
      }

      const result =
        await MediaLibrary
          .getAssetsAsync({
            first: 60,

            mediaType:
              MediaLibrary
                .MediaType
                .photo,

            sortBy: [
              [
                MediaLibrary
                  .SortBy
                  .creationTime,

                false,
              ],
            ],

            resolveWithFullInfo:
              Platform.OS ===
              'android',
          });

      setGalleryAssets(
        result.assets
      );

      setSelectedImages([]);

      setImageCaption('');

      setGalleryVisible(
        true
      );
    } catch (error) {
      console.log(
        'Gallery error:',
        error
      );

      Alert.alert(
        'Gallery error',
        'Unable to load your photos.'
      );
    }
  }


  function toggleImage(
    asset
  ) {
    const exists =
      selectedImages.some(
        (image) =>
          image.id ===
          asset.id
      );

    if (exists) {
      setSelectedImages(
        (previous) =>
          previous.filter(
            (image) =>
              image.id !==
              asset.id
          )
      );

      return;
    }

    if (
      selectedImages.length >=
      10
    ) {
      Alert.alert(
        'Maximum reached',
        'You can send up to 10 photos at once.'
      );

      return;
    }

    setSelectedImages(
      (previous) => [
        ...previous,
        asset,
      ]
    );
  }


  async function takePhoto() {
    const permission =
      await ImagePicker
        .requestCameraPermissionsAsync();

    if (
      !permission.granted
    ) {
      Alert.alert(
        'Camera permission',
        'Please allow SABI to use your camera.'
      );

      return;
    }

    const result =
      await ImagePicker
        .launchCameraAsync({
          mediaTypes: [
            'images',
          ],

          quality: 0.85,
        });

    if (
      result.canceled
    ) {
      return;
    }

    const photo = {
      id:
        `camera-${Date.now()}`,

      uri:
        result.assets[0]
          .uri,
    };

    setGalleryAssets(
      (previous) => [
        photo,
        ...previous,
      ]
    );

    setSelectedImages(
      (previous) => [
        ...previous,
        photo,
      ]
    );
  }


  function sendGalleryImages() {
    if (
      selectedImages.length ===
      0
    ) {
      return;
    }

    onSendMessage({
      id:
        Date.now().toString(),

      sender: 'me',

      type: 'images',

      images:
        selectedImages.map(
          (image) =>
            image.uri
        ),

      caption:
        imageCaption.trim(),

      time:
        getCurrentTime(),

      createdAt:
        Date.now(),

      status: 'sent',
    });

    setGalleryVisible(false);

    setSelectedImages([]);

    setImageCaption('');

    scrollToBottom();
  }


  /* =====================================================
     FILE SCREEN
  ===================================================== */

  function openFileScreen() {
    setAttachmentVisible(
      false
    );

    setGalleryVisible(false);

    setFileVisible(true);
  }


  async function chooseDocument() {
    try {
      const result =
        await DocumentPicker
          .getDocumentAsync({
            type: '*/*',

            multiple: false,

            copyToCacheDirectory:
              true,
          });

      if (result.canceled) {
        return;
      }

      const file =
        result.assets[0];

      setFileVisible(false);

      onSendMessage({
        id:
          Date.now().toString(),

        sender: 'me',

        type: 'file',

        file: {
          uri: file.uri,

          name:
            file.name,

          size:
            file.size,

          mimeType:
            file.mimeType,
        },

        time:
          getCurrentTime(),

        createdAt:
          Date.now(),

        status: 'sent',
      });

      scrollToBottom();
    } catch (error) {
      console.log(
        'Document picker:',
        error
      );

      Alert.alert(
        'File error',
        'Unable to open this file.'
      );
    }
  }


  async function choosePhotoOrVideo() {
    try {
      const permission =
        await ImagePicker
          .requestMediaLibraryPermissionsAsync();

      if (
        !permission.granted
      ) {
        Alert.alert(
          'Permission required',
          'Please allow SABI to access your media.'
        );

        return;
      }

      const result =
        await ImagePicker
          .launchImageLibraryAsync({
            mediaTypes: [
              'images',
              'videos',
            ],

            quality: 0.85,
          });

      if (result.canceled) {
        return;
      }

      const asset =
        result.assets[0];

      setFileVisible(false);

      if (
        asset.type ===
        'image'
      ) {
        onSendMessage({
          id:
            Date.now()
              .toString(),

          sender: 'me',

          type: 'images',

          images: [
            asset.uri,
          ],

          caption: '',

          time:
            getCurrentTime(),

          createdAt:
            Date.now(),

          status: 'sent',
        });
      } else {
        onSendMessage({
          id:
            Date.now()
              .toString(),

          sender: 'me',

          type: 'file',

          file: {
            uri:
              asset.uri,

            name:
              asset.fileName ||
              'Video',

            size:
              asset.fileSize,

            mimeType:
              asset.mimeType ||
              'video/mp4',
          },

          time:
            getCurrentTime(),

          createdAt:
            Date.now(),

          status: 'sent',
        });
      }

      scrollToBottom();
    } catch (error) {
      console.log(
        error
      );
    }
  }


  async function scanDocument() {
    try {
      const permission =
        await ImagePicker
          .requestCameraPermissionsAsync();

      if (
        !permission.granted
      ) {
        Alert.alert(
          'Camera permission',
          'Please allow SABI to use your camera.'
        );

        return;
      }

      const result =
        await ImagePicker
          .launchCameraAsync({
            mediaTypes: [
              'images',
            ],

            quality: 0.9,
          });

      if (result.canceled) {
        return;
      }

      const asset =
        result.assets[0];

      setFileVisible(false);

      onSendMessage({
        id:
          Date.now().toString(),

        sender: 'me',

        type: 'file',

        file: {
          uri:
            asset.uri,

          name:
            `Scanned document ${Date.now()}.jpg`,

          size:
            asset.fileSize,

          mimeType:
            'image/jpeg',
        },

        time:
          getCurrentTime(),

        createdAt:
          Date.now(),

        status: 'sent',
      });

      scrollToBottom();
    } catch (error) {
      console.log(
        error
      );
    }
  }


  /* =====================================================
     CONTACT SHARING
  ===================================================== */

  function openContactPicker() {
    setAttachmentVisible(
      false
    );

    setFileVisible(false);

    setGalleryVisible(false);

    setContactPickerVisible(
      true
    );
  }


  const filteredContacts =
    contacts.filter(
      (person) => {
        const query =
          contactSearch
            .trim()
            .toLowerCase();

        if (!query) {
          return true;
        }

        return (
          person.name
            ?.toLowerCase()
            .includes(query) ||

          person.username
            ?.toLowerCase()
            .includes(query) ||

          person.phone
            ?.includes(query)
        );
      }
    );


  const contactGroups =
    filteredContacts.reduce(
      (
        groups,
        person
      ) => {
        const letter =
          (
            person.name ||
            '#'
          )
            .charAt(0)
            .toUpperCase();

        if (
          !groups[letter]
        ) {
          groups[letter] =
            [];
        }

        groups[letter].push(
          person
        );

        return groups;
      },
      {}
    );


  const contactSections =
    Object.keys(
      contactGroups
    )
      .sort()
      .map((letter) => ({
        title: letter,

        data:
          contactGroups[
            letter
          ],
      }));


  const alphabet =
    'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
      .split('');


  function jumpToLetter(
    letter
  ) {
    const sectionIndex =
      contactSections.findIndex(
        (section) =>
          section.title ===
          letter
      );

    if (
      sectionIndex === -1
    ) {
      return;
    }

    contactSectionRef
      .current
      ?.scrollToLocation({
        sectionIndex,

        itemIndex: 0,

        animated: true,

        viewPosition: 0,
      });
  }


  function shareContact(
    person
  ) {
    setContactPickerVisible(
      false
    );

    onSendMessage({
      id:
        Date.now().toString(),

      sender: 'me',

      type: 'contact',

      sharedContact: {
        id:
          person.id,

        name:
          person.name,

        username:
          person.username,

        phone:
          person.phone,

        profileImage:
          person.profileImage,
      },

      time:
        getCurrentTime(),

      createdAt:
        Date.now(),

      status: 'sent',
    });

    scrollToBottom();
  }


  /* =====================================================
     CONTACT INFO / ADD CONTACT
  ===================================================== */

  function openContactInfo(
    person
  ) {
    setSelectedSharedContact(
      person
    );

    setContactInfoVisible(
      true
    );
  }


  async function createNewContact() {
    if (
      !selectedSharedContact
    ) {
      return;
    }

    try {
      await Contacts
        .presentFormAsync(
          null,
          {
            firstName:
              selectedSharedContact
                .name,

            phoneNumbers: [
              {
                label:
                  'mobile',

                number:
                  selectedSharedContact
                    .phone,
              },
            ],
          }
        );
    } catch (error) {
      console.log(
        error
      );

      Alert.alert(
        'Contacts',
        'Unable to open the contact form.'
      );
    }
  }


  async function addToExisting() {
    try {
      const permission =
        await Contacts
          .requestPermissionsAsync();

      if (
        !permission.granted
      ) {
        Alert.alert(
          'Contacts permission',
          'Please allow SABI to access contacts.'
        );

        return;
      }

      const existing =
        await Contacts
          .presentContactPickerAsync();

      if (!existing) {
        return;
      }

      await Contacts
        .presentFormAsync(
          existing.id
        );
    } catch (error) {
      console.log(
        error
      );
    }
  }


  /* =====================================================
     VOICE RECORDING
  ===================================================== */

  async function startRecording() {
    try {
      const permission =
        await AudioModule
          .requestRecordingPermissionsAsync();

      if (
        !permission.granted
      ) {
        Alert.alert(
          'Microphone permission',
          'Please allow SABI to use your microphone.'
        );

        return;
      }

      await setAudioModeAsync({
        allowsRecording:
          true,

        playsInSilentMode:
          true,
      });

      await audioRecorder
        .prepareToRecordAsync();

      audioRecorder.record();
    } catch (error) {
      console.log(
        'Recording error:',
        error
      );

      Alert.alert(
        'Recording error',
        'SABI could not start recording.'
      );
    }
  }


  async function stopAndSendRecording() {
    if (
      !recorderState.isRecording
    ) {
      return;
    }

    try {
      const durationMillis =
        recorderState
          .durationMillis;

      await audioRecorder
        .stop();

      const audioUri =
        audioRecorder.uri;

      await setAudioModeAsync({
        allowsRecording:
          false,

        playsInSilentMode:
          true,
      });

      if (!audioUri) {
        return;
      }

      onSendMessage({
        id:
          Date.now().toString(),

        sender: 'me',

        type: 'voice',

        audioUri,

        durationMillis,

        time:
          getCurrentTime(),

        createdAt:
          Date.now(),

        status: 'sent',
      });

      scrollToBottom();
    } catch (error) {
      console.log(
        'Stop recording:',
        error
      );
    }
  }


  async function cancelRecording() {
    if (
      !recorderState.isRecording
    ) {
      return;
    }

    try {
      await audioRecorder
        .stop();

      await setAudioModeAsync({
        allowsRecording:
          false,

        playsInSilentMode:
          true,
      });
    } catch (error) {
      console.log(
        error
      );
    }
  }


  /* =====================================================
     RENDER IMAGE MESSAGE
  ===================================================== */

  function renderImages(
    item
  ) {
    const allImages =
      item.images || [];

    const visible =
      allImages.slice(
        0,
        4
      );

    const extra =
      allImages.length -
      visible.length;

    const rotations = [
      '-12deg',
      '-5deg',
      '6deg',
      '13deg',
    ];

    return (
      <View
        style={
          styles.sentImagesContainer
        }
      >
        <View
          style={
            styles.sentImagesFan
          }
        >
          {visible.map(
            (
              uri,
              index
            ) => {
              const last =
                index ===
                visible.length -
                  1;

              return (
                <View
                  key={
                    `${uri}-${index}`
                  }
                  style={[
                    styles.sentImageCard,

                    {
                      left:
                        index *
                        37,

                      top:
                        index %
                          2 ===
                        0
                          ? 12
                          : 3,

                      zIndex:
                        index + 1,

                      transform: [
                        {
                          rotate:
                            rotations[
                              index
                            ],
                        },
                      ],
                    },
                  ]}
                >
                  <Image
                    source={{
                      uri,
                    }}
                    style={
                      styles.sentImage
                    }
                  />

                  {last &&
                    extra >
                      0 && (
                      <View
                        style={
                          styles.imageExtraOverlay
                        }
                      >
                        <Text
                          style={
                            styles.imageExtraText
                          }
                        >
                          +{extra}
                        </Text>
                      </View>
                    )}
                </View>
              );
            }
          )}
        </View>

        {item.caption ? (
          <Text
            style={
              styles.sentImageCaption
            }
          >
            {item.caption}
          </Text>
        ) : null}

        <View
          style={
            styles.imageMetaRow
          }
        >
          <Text
            style={
              styles.imageMetaText
            }
          >
            {item.time}
          </Text>

          <Ionicons
            name="checkmark-done"
            size={18}
            color="#68137B"
          />
        </View>
      </View>
    );
  }


  /* =====================================================
     RENDER FILE MESSAGE
  ===================================================== */

  function renderFileMessage(
    item
  ) {
    return (
      <View
        style={
          styles.fileMessageBubble
        }
      >
        <View
          style={
            styles.fileMessageIcon
          }
        >
          <Ionicons
            name="document-text"
            size={29}
            color="#FFFFFF"
          />
        </View>

        <View
          style={
            styles.fileMessageInfo
          }
        >
          <Text
            numberOfLines={1}
            style={
              styles.fileMessageName
            }
          >
            {item.file.name}
          </Text>

          <Text
            style={
              styles.fileMessageSize
            }
          >
            {formatBytes(
              item.file.size
            )}
          </Text>
        </View>

        <View
          style={
            styles.fileMessageMeta
          }
        >
          <Text
            style={
              styles.fileMessageTime
            }
          >
            {item.time}
          </Text>

          <Ionicons
            name="checkmark-done"
            size={18}
            color="#FFFFFF"
          />
        </View>

        <View
          style={
            styles.fileBubbleTail
          }
        />
      </View>
    );
  }


  /* =====================================================
     RENDER SHARED CONTACT
  ===================================================== */

  function renderContactMessage(
    item
  ) {
    const person =
      item.sharedContact;

    return (
      <View
        style={
          styles.contactMessageBubble
        }
      >
        <View
          style={
            styles.contactMessageCard
          }
        >
          <Image
            source={
              getContactImage(
                person
              )
            }
            style={
              styles.contactMessageImage
            }
          />

          <View
            style={
              styles.contactMessageDetails
            }
          >
            <Text
              style={
                styles.contactMessageName
              }
            >
              {person.name}
            </Text>

            <Text
              style={
                styles.contactMessagePhone
              }
            >
              {person.phone}
            </Text>
          </View>
        </View>

        <Pressable
          style={
            styles.addContactButton
          }
          onPress={() =>
            openContactInfo(
              person
            )
          }
        >
          <Text
            style={
              styles.addContactButtonText
            }
          >
            ADD CONTACT
          </Text>
        </Pressable>

        <View
          style={
            styles.contactMessageTail
          }
        />
      </View>
    );
  }


  /* =====================================================
     RENDER MESSAGE
  ===================================================== */

  function renderMessage({
    item,
  }) {
    if (
      item.type ===
      'images'
    ) {
      return (
        <View
          style={[
            styles.messageRow,
            styles.myMessageRow,
          ]}
        >
          {renderImages(
            item
          )}
        </View>
      );
    }

    if (
      item.type ===
      'file'
    ) {
      return (
        <View
          style={[
            styles.messageRow,
            styles.myMessageRow,
          ]}
        >
          {renderFileMessage(
            item
          )}
        </View>
      );
    }

    if (
      item.type ===
      'contact'
    ) {
      return (
        <View
          style={[
            styles.messageRow,
            styles.myMessageRow,
          ]}
        >
          {renderContactMessage(
            item
          )}
        </View>
      );
    }

    if (
      item.type ===
      'voice'
    ) {
      return (
        <View
          style={[
            styles.messageRow,
            styles.myMessageRow,
          ]}
        >
          <VoiceMessageBubble
            item={item}
            profileImage={
              myProfileImage
            }
          />
        </View>
      );
    }

    const isMine =
      item.sender ===
      'me';

    return (
      <View
        style={[
          styles.messageRow,

          isMine
            ? styles.myMessageRow
            : styles.theirMessageRow,
        ]}
      >
        <View
          style={[
            styles.messageBubble,

            isMine
              ? styles.myMessageBubble
              : styles.theirMessageBubble,
          ]}
        >
          <Text
            style={[
              styles.messageText,

              isMine &&
                styles
                  .myMessageText,
            ]}
          >
            {item.text}
          </Text>

          <View
            style={
              styles.messageMeta
            }
          >
            <Text
              style={[
                styles.messageTime,

                isMine &&
                  styles
                    .myMessageTime,
              ]}
            >
              {item.time}
            </Text>

            {isMine && (
              <Ionicons
                name="checkmark-done"
                size={19}
                color="#E8D5EC"
              />
            )}
          </View>

          <View
            style={[
              styles.messageTail,

              isMine
                ? styles.myMessageTail
                : styles
                    .theirMessageTail,
            ]}
          />
        </View>
      </View>
    );
  }


  /* =====================================================
     MAIN SCREEN
  ===================================================== */

  return (
    <View
      style={
        styles.conversationScreen
      }
    >
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#FFFFFF"
      />

      <KeyboardAvoidingView
        style={
          styles.conversationKeyboard
        }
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
            styles.chatHeader
          }
        >
          <Pressable
            style={
              styles.chatBackButton
            }
            onPress={onBack}
          >
            <Ionicons
              name="chevron-back"
              size={29}
              color="#111111"
            />
          </Pressable>

          <Pressable
            style={
              styles.chatProfileImageWrapper
            }
            onPress={
              onViewProfile
            }
          >
            <Image
              source={
                getContactImage(
                  contact
                )
              }
              style={
                styles.chatProfileImage
              }
            />

            {contact?.online && (
              <View
                style={
                  styles.chatOnlineDot
                }
              />
            )}
          </Pressable>

          <Pressable
            style={
              styles.chatHeaderInfo
            }
            onPress={
              onViewProfile
            }
          >
            <Text
              numberOfLines={1}
              style={
                styles.chatContactName
              }
            >
              {contact?.name ||
                'SABI User'}
            </Text>

            <Text
              style={
                styles.chatContactStatus
              }
            >
              {contact?.online
                ? 'Online'
                : contact?.lastSeen ||
                  'Offline'}
            </Text>
          </Pressable>

          <Pressable
            style={
              styles.chatCallButton
            }
            onPress={onCall}
          >
            <Ionicons
              name="call"
              size={27}
              color="#68137B"
            />
          </Pressable>
        </View>


        {/* CHAT AREA */}

        <ImageBackground
          source={require(
            '../../assets/chat-background.png'
          )}
          style={
            styles.chatMessageBackground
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
            ref={listRef}
            data={messages}
            keyExtractor={(
              item
            ) => item.id}
            renderItem={
              renderMessage
            }
            showsVerticalScrollIndicator={
              false
            }
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={
              styles.messageListContent
            }
            onContentSizeChange={() => {
              if (
                messages.length >
                0
              ) {
                listRef.current
                  ?.scrollToEnd({
                    animated:
                      false,
                  });
              }
            }}
          />
        </ImageBackground>


        {/* =================================================
            COMPOSER / RECORDING BAR
        ================================================= */}

        {recorderState.isRecording ? (
          <View
            style={
              styles.recordingComposer
            }
          >
            <Pressable
              style={
                styles.cancelRecordingButton
              }
              onPress={
                cancelRecording
              }
            >
              <Ionicons
                name="close"
                size={26}
                color="#68137B"
              />
            </Pressable>

            <View
              style={
                styles.recordingCenter
              }
            >
              <View
                style={
                  styles.recordingDot
                }
              />

              <Text
                style={
                  styles.recordingTime
                }
              >
                {formatDuration(
                  recorderState
                    .durationMillis
                )}
              </Text>

              <Text
                style={
                  styles.recordingText
                }
              >
                Recording...
              </Text>
            </View>

            <Pressable
              style={
                styles.recordingSendButton
              }
              onPress={
                stopAndSendRecording
              }
            >
              <Ionicons
                name="send"
                size={23}
                color="#FFFFFF"
              />
            </Pressable>
          </View>
        ) : (
          <View
            style={
              styles.chatComposer
            }
          >
            <Pressable
              style={
                styles.chatAddButton
              }
              onPress={
                openAttachmentMenu
              }
            >
              <Ionicons
                name="add"
                size={32}
                color="#111111"
              />
            </Pressable>

            <View
              style={
                styles.chatInputContainer
              }
            >
              <TextInput
                value={message}
                onChangeText={
                  setMessage
                }
                placeholder="Message"
                placeholderTextColor="#AAAAAA"
                style={
                  styles.chatTextInput
                }
                multiline
                textAlignVertical="center"
              />

              <Pressable
  style={styles.chatEmojiButton}
  onPress={() =>
    setChatEmojiVisible(true)
  }
>
  <Ionicons
    name="happy-outline"
    size={23}
    color="#111111"
  />
</Pressable>
            </View>

            {message
              .trim()
              .length === 0 ? (
              <Pressable
                style={
                  styles.chatMicButton
                }
                onPress={
                  startRecording
                }
              >
                <Ionicons
                  name="mic"
                  size={28}
                  color="#68137B"
                />
              </Pressable>
            ) : null}

            <Pressable
              style={
                styles.chatSendButton
              }
              onPress={
                handleSendMessage
              }
            >
              <Ionicons
                name="send"
                size={23}
                color="#FFFFFF"
              />
            </Pressable>
          </View>
        )}
      </KeyboardAvoidingView>


      {/* =================================================
          PLUS ATTACHMENT MENU
      ================================================= */}

      <Modal
        visible={
          attachmentVisible
        }
        transparent
        animationType="fade"
        onRequestClose={() =>
          setAttachmentVisible(
            false
          )
        }
      >
        <Pressable
          style={
            styles.attachmentOverlay
          }
          onPress={() =>
            setAttachmentVisible(
              false
            )
          }
        >
          <Pressable
            style={
              styles.attachmentMenu
            }
            onPress={() => {}}
          >
            <AttachmentOption
              icon="images"
              label="Gallery"
              onPress={
                openGallery
              }
            />

            <AttachmentOption
              icon="document-text"
              label="File"
              onPress={
                openFileScreen
              }
            />

            <AttachmentOption
              icon="person-circle"
              label="Contact"
              onPress={
                openContactPicker
              }
            />

            <AttachmentOption
              icon="location"
              label="Location"
              onPress={() => {
                setAttachmentVisible(
                  false
                );

                Alert.alert(
                  'Location',
                  'Location sharing will be added next.'
                );
              }}
            />
          </Pressable>
        </Pressable>
      </Modal>


      {/* =================================================
          GALLERY
      ================================================= */}

      <Modal
        visible={
          galleryVisible
        }
        transparent
        animationType="slide"
        onRequestClose={() =>
          setGalleryVisible(
            false
          )
        }
      >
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
          <View
            style={
              styles.galleryOverlay
            }
          >
            <View
              style={
                styles.gallerySheet
              }
            >
              <View
                style={
                  styles.sheetHandle
                }
              />

              <View
                style={
                  styles.galleryHeader
                }
              >
                <Pressable
                  onPress={() =>
                    setGalleryVisible(
                      false
                    )
                  }
                >
                  <Ionicons
                    name="close"
                    size={38}
                    color="#606060"
                  />
                </Pressable>

                <View
                  style={
                    styles.galleryTitleRow
                  }
                >
                  <Text
                    style={
                      styles.galleryTitle
                    }
                  >
                    Recents
                  </Text>

                  <Ionicons
                    name="chevron-down"
                    size={27}
                    color="#111111"
                  />
                </View>

                <View
                  style={{
                    width: 38,
                  }}
                />
              </View>

              <FlatList
                data={[
                  {
                    id:
                      '__camera__',
                    camera: true,
                  },

                  ...galleryAssets,
                ]}
                keyExtractor={(
                  item
                ) => item.id}
                numColumns={3}
                showsVerticalScrollIndicator={
                  false
                }
                contentContainerStyle={{
                  paddingBottom:
                    110,
                }}
                renderItem={({
                  item,
                }) => {
                  if (
                    item.camera
                  ) {
                    return (
                      <Pressable
                        style={
                          styles.cameraTile
                        }
                        onPress={
                          takePhoto
                        }
                      >
                        <Ionicons
                          name="camera-outline"
                          size={40}
                          color="#FFFFFF"
                        />
                      </Pressable>
                    );
                  }

                  const selectedIndex =
                    selectedImages.findIndex(
                      (
                        image
                      ) =>
                        image.id ===
                        item.id
                    );

                  const selected =
                    selectedIndex !==
                    -1;

                  return (
                    <Pressable
                      style={
                        styles.galleryImageTile
                      }
                      onPress={() =>
                        toggleImage(
                          item
                        )
                      }
                    >
                      <Image
                        source={{
                          uri:
                            item.uri,
                        }}
                        style={
                          styles.galleryImage
                        }
                      />

                      <View
                        style={[
                          styles.gallerySelection,

                          selected &&
                            styles.gallerySelectionActive,
                        ]}
                      >
                        {selected ? (
                          <Text
                            style={
                              styles.gallerySelectionText
                            }
                          >
                            {selectedIndex +
                              1}
                          </Text>
                        ) : null}
                      </View>
                    </Pressable>
                  );
                }}
              />

              {selectedImages.length >
              0 ? (
                <View
                  style={
                    styles.galleryCaptionBar
                  }
                >
                  <TextInput
                    value={
                      imageCaption
                    }
                    onChangeText={
                      setImageCaption
                    }
                    placeholder="Add a caption..."
                    placeholderTextColor="#E4D9E6"
                    style={
                      styles.galleryCaptionInput
                    }
                  />

                  <Ionicons
                    name="happy-outline"
                    size={27}
                    color="#FFFFFF"
                  />

                  <Pressable
                    style={
                      styles.gallerySendButton
                    }
                    onPress={
                      sendGalleryImages
                    }
                  >
                    <Ionicons
                      name="send"
                      size={26}
                      color="#FFFFFF"
                    />
                  </Pressable>
                </View>
              ) : (
                <View
                  style={
                    styles.attachmentBottomTabs
                  }
                >
                  <AttachmentOption
                    icon="images"
                    label="Gallery"
                    active
                    onPress={() => {}}
                  />

                  <AttachmentOption
                    icon="document-text"
                    label="File"
                    onPress={
                      openFileScreen
                    }
                  />

                  <AttachmentOption
                    icon="person-circle"
                    label="Contact"
                    onPress={
                      openContactPicker
                    }
                  />

                  <AttachmentOption
                    icon="location"
                    label="Location"
                    onPress={() =>
                      Alert.alert(
                        'Location'
                      )
                    }
                  />
                </View>
              )}
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>


      {/* =================================================
          FILE SCREEN
      ================================================= */}

      <Modal
        visible={
          fileVisible
        }
        transparent
        animationType="slide"
        onRequestClose={() =>
          setFileVisible(
            false
          )
        }
      >
        <View
          style={
            styles.sheetOverlay
          }
        >
          <View
            style={
              styles.fileSheet
            }
          >
            <View
              style={
                styles.sheetHandle
              }
            />

            <View
              style={
                styles.fileSheetHeader
              }
            >
              <Pressable
                onPress={() =>
                  setFileVisible(
                    false
                  )
                }
              >
                <Ionicons
                  name="close"
                  size={38}
                  color="#656565"
                />
              </Pressable>

              <Text
                style={
                  styles.fileSheetTitle
                }
              >
                File
              </Text>

              <View
                style={{
                  width: 38,
                }}
              />
            </View>

            <View
              style={
                styles.fileOptionsCard
              }
            >
              <Pressable
                style={
                  styles.fileOptionRow
                }
                onPress={
                  chooseDocument
                }
              >
                <Text
                  style={
                    styles.fileOptionText
                  }
                >
                  Choose from files
                </Text>

                <Ionicons
                  name="documents"
                  size={27}
                  color="#333333"
                />
              </Pressable>

              <Pressable
                style={
                  styles.fileOptionRow
                }
                onPress={
                  choosePhotoOrVideo
                }
              >
                <Text
                  style={
                    styles.fileOptionText
                  }
                >
                  Choose photo or video
                </Text>

                <Ionicons
                  name="images"
                  size={27}
                  color="#333333"
                />
              </Pressable>

              <Pressable
                style={[
                  styles.fileOptionRow,
                  {
                    borderBottomWidth:
                      0,
                  },
                ]}
                onPress={
                  scanDocument
                }
              >
                <Text
                  style={
                    styles.fileOptionText
                  }
                >
                  Scan document
                </Text>

                <Ionicons
                  name="scan"
                  size={28}
                  color="#333333"
                />
              </Pressable>
            </View>

            <View
              style={
                styles.attachmentBottomTabs
              }
            >
              <AttachmentOption
                icon="images"
                label="Gallery"
                onPress={
                  openGallery
                }
              />

              <AttachmentOption
                icon="document-text"
                label="File"
                active
                onPress={() => {}}
              />

              <AttachmentOption
                icon="person-circle"
                label="Contact"
                onPress={
                  openContactPicker
                }
              />

              <AttachmentOption
                icon="location"
                label="Location"
                onPress={() =>
                  Alert.alert(
                    'Location'
                  )
                }
              />
            </View>
          </View>
        </View>
      </Modal>


      {/* =================================================
          CONTACT PICKER
      ================================================= */}

      <Modal
        visible={
          contactPickerVisible
        }
        animationType="slide"
        onRequestClose={() =>
          setContactPickerVisible(
            false
          )
        }
      >
        <SafeAreaView
          style={
            styles.contactPickerScreen
          }
        >
          <StatusBar
            barStyle="dark-content"
            backgroundColor="#FFFFFF"
          />

          <View
            style={
              styles.contactPickerTop
            }
          >
            <Pressable
              onPress={() =>
                setContactPickerVisible(
                  false
                )
              }
              style={
                styles.contactPickerClose
              }
            >
              <Ionicons
                name="close"
                size={27}
                color="#68137B"
              />
            </Pressable>

            <View
              style={
                styles.contactPickerSearch
              }
            >
              <Ionicons
                name="search-outline"
                size={27}
                color="#A9AFBA"
              />

              <TextInput
                value={
                  contactSearch
                }
                onChangeText={
                  setContactSearch
                }
                placeholder="Name, number, @username"
                placeholderTextColor="#A5ABB6"
                style={
                  styles.contactPickerSearchInput
                }
              />
            </View>
          </View>

          <SectionList
            ref={
              contactSectionRef
            }
            sections={
              contactSections
            }
            keyExtractor={(
              item
            ) => item.id}
            showsVerticalScrollIndicator={
              false
            }
            contentContainerStyle={
              styles.contactPickerContent
            }
            stickySectionHeadersEnabled={
              false
            }
            renderSectionHeader={({
              section,
            }) => (
              <Text
                style={
                  styles.contactPickerLetter
                }
              >
                {section.title}
              </Text>
            )}
            renderItem={({
              item,
            }) => (
              <Pressable
                style={
                  styles.contactPickerRow
                }
                onPress={() =>
                  shareContact(
                    item
                  )
                }
              >
                <View
                  style={
                    styles.contactPickerAvatarContainer
                  }
                >
                  <Image
                    source={
                      getContactImage(
                        item
                      )
                    }
                    style={
                      styles.contactPickerAvatar
                    }
                  />

                  {item.online && (
                    <View
                      style={
                        styles.contactPickerOnline
                      }
                    />
                  )}
                </View>

                <View
                  style={
                    styles.contactPickerRowInfo
                  }
                >
                  <Text
                    style={
                      styles.contactPickerName
                    }
                  >
                    {item.name}
                  </Text>

                  <Text
                    style={
                      styles.contactPickerStatus
                    }
                  >
                    {item.lastSeen ||
                      'Online'}
                  </Text>
                </View>
              </Pressable>
            )}
          />

          <View
            style={
              styles.contactAlphabetBar
            }
          >
            {alphabet.map(
              (letter) => (
                <Pressable
                  key={
                    letter
                  }
                  onPress={() =>
                    jumpToLetter(
                      letter
                    )
                  }
                >
                  <Text
                    style={
                      styles.contactAlphabetLetter
                    }
                  >
                    {letter}
                  </Text>
                </Pressable>
              )
            )}
          </View>
        </SafeAreaView>
      </Modal>


      {/* =================================================
          CONTACT INFO SCREEN
      ================================================= */}

      <Modal
        visible={
          contactInfoVisible
        }
        animationType="slide"
        onRequestClose={() =>
          setContactInfoVisible(
            false
          )
        }
      >
        <SafeAreaView
          style={
            styles.contactInfoScreen
          }
        >
          <View
            style={
              styles.contactInfoHeader
            }
          >
            <Pressable
              style={
                styles.contactInfoClose
              }
              onPress={() =>
                setContactInfoVisible(
                  false
                )
              }
            >
              <Ionicons
                name="close"
                size={34}
                color="#3C3C3C"
              />
            </Pressable>

            <Text
              style={
                styles.contactInfoTitle
              }
            >
              Info
            </Text>
          </View>

          {selectedSharedContact && (
            <>
              <View
                style={
                  styles.contactInfoCard
                }
              >
                <Image
                  source={
                    getContactImage(
                      selectedSharedContact
                    )
                  }
                  style={
                    styles.contactInfoImage
                  }
                />

                <View
                  style={
                    styles.contactInfoMain
                  }
                >
                  <Text
                    style={
                      styles.contactInfoName
                    }
                  >
                    {
                      selectedSharedContact
                        .name
                    }
                  </Text>

                  <Text
                    style={
                      styles.contactInfoPhone
                    }
                  >
                    {
                      selectedSharedContact
                        .phone
                    }
                  </Text>
                </View>
              </View>

              <Pressable
                style={
                  styles.contactInfoAction
                }
                onPress={() => {
                  setContactInfoVisible(
                    false
                  );

                  if (
                    onStartContactChat
                  ) {
                    onStartContactChat(
                      selectedSharedContact
                    );
                  }
                }}
              >
                <Text
                  style={
                    styles.contactInfoActionText
                  }
                >
                  Send Message
                </Text>
              </Pressable>

              <Pressable
                style={
                  styles.contactInfoAction
                }
                onPress={
                  createNewContact
                }
              >
                <Text
                  style={
                    styles.contactInfoActionText
                  }
                >
                  Create New Contact
                </Text>
              </Pressable>

              <Pressable
                style={
                  styles.contactInfoAction
                }
                onPress={
                  addToExisting
                }
              >
                <Text
                  style={
                    styles.contactInfoActionText
                  }
                >
                  Add to Existing
                </Text>
              </Pressable>

              <View
                style={
                  styles.mobileNumberSection
                }
              >
                <Text
                  style={
                    styles.mobileNumberLabel
                  }
                >
                  mobile
                </Text>

                <Text
                  style={
                    styles.mobileNumber
                  }
                >
                  {
                    selectedSharedContact
                      .phone
                  }
                </Text>
              </View>
            </>
          )}
        </SafeAreaView>
      </Modal>
      <EmojiPicker
  visible={
    chatEmojiVisible
  }

  onClose={() =>
    setChatEmojiVisible(
      false
    )
  }

  onSelectEmoji={(
    emoji
  ) =>
    insertChatEmoji(
      emoji
    )
  }
/>
    </View>
  );
}

/* =====================================================
   SCREEN 11 - CHAT LIST
===================================================== */
