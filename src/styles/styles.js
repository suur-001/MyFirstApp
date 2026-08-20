import { Dimensions, StyleSheet } from 'react-native';

const CHAT_WIDTH = Dimensions.get('window').width;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    width: '100%',
    height: '100%',
  },

  /* Splash */

  splashLogo: {
    position: 'absolute',
    top: '44%',
    alignSelf: 'center',
    color: '#5E1470',
    fontSize: 72,
    fontWeight: '900',
    fontStyle: 'italic',
    letterSpacing: 2,
    transform: [{ rotate: '1deg' }],
  },

  /* Community screen */

  communityContent: {
    position: 'absolute',
    left: 20,
    right: 20,
    bottom: 40,
  },

  communityTitle: {
    color: '#090909',
    fontSize: 32,
    fontWeight: '700',
    lineHeight: 35,
  },

  communityDescription: {
    color: '#000000',
    fontSize: 15,
    lineHeight: '100%',
    marginTop: 14,
    marginBottom: 28,
  },

  primaryButton: {
    width: 362,
    minHeight: 52,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#5E1470',
  },

  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },

  buttonPressed: {
    opacity: 0.8,
  },

  /* Phone screen */

  backButton: {
    position: 'absolute',
    top: 30,
    left: 10,
    width: 30,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 5,
  },

  backButtonText: {
    color: '#5E1470',
    fontSize: 31,
  },

  phoneContent: {
    position: 'absolute',
    left: 20,
    right: 20,
    top: '38%',
  },

  phoneTitle: {
    color: '#000000',
    fontSize: 32,
    lineHeight: "100%",
    fontWeight: '800',
  },

  highlightedText: {
    color: '#5E1470',
    fontStyle: 'italic',
  },

  phoneDescription: {
    color: '#000000',
    fontSize: 16,
    lineHeight: "100%",
    marginTop: 18,
    maxWidth: 330,
    height: 66,
  },

  phoneInputRow: {
    flexDirection: 'row',
    marginTop: 30,
    gap: 10,
  },

  countryCodeBox: {
    width: 104,
    minHeight: 55,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  flag: {
    fontSize: 19,
    marginRight: 4,
  },

  countryCodeText: {
    color: '#989199',
    fontSize: 14,
  },

  phoneInput: {
    flex: 1,
    minHeight: 55,
    borderRadius: 12,
    paddingHorizontal: 14,
    backgroundColor: '#FFFFFF',
    color: '#1F1920',
    fontSize: 16,
  },

  continueButton: {
    marginTop: 72,
  },

  /* Verification */

  otpBackButton: {
  position: 'absolute',
  top: 32,
  left: 12,
  width: 30,
  height: 48,
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 5,
  },

  otpBackText: {
  color: '#5E1470',
  fontSize: 28,
  },

  otpContent: {
  paddingHorizontal: 16,
  paddingTop: 70,
  },

  otpTitle: {
  color: '#000000',
  fontSize: 30,
  fontWeight: '800',
  },

  otpDescription: {
  color: '#000000',
  fontSize: 16,
  marginTop: 8,
  },

  maskedPhoneNumber: {
  color: '#000000',
  fontSize: 16,
  marginTop: 3,
  },

  otpBoxesContainer: {
  position: 'relative',
  flexDirection: 'row',
  justifyContent: 'space-between',
  marginTop: 28,
  },

  otpBox: {
  width: '21%',
  height: 73,
  borderRadius: 10,
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: '#FFFFFF',
  borderWidth: 1,
  borderColor: 'transparent',
  },

  activeOtpBox: {
  borderColor: '#5E1470',
  },

  otpNumber: {
  color: '#171217',
  fontSize: 20,
  fontWeight: '600',
  },

  hiddenOtpInput: {
  position: 'absolute',
  width: '100%',
  height: 60,
  opacity: 0.01,
  },

  resendRow: {
  flexDirection: 'row',
  justifyContent: 'flex-end',
  alignItems: 'center',
  marginTop: 12,
  },

  resendQuestion: {
  color: '#000000',
  fontSize: 13,
  fontStyle: 'italic',
  },

  resendLink: {
  color: '#5E1470',
  fontSize: 13,
  fontStyle: 'italic',
  marginLeft: 3,
  },

  otpContinueButton: {
  height: 52,
  borderRadius: 30,
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: '#5E1470',
  marginTop: 58,
  },

  otpContinueText: {
  color: '#FFFFFF',
  fontSize: 15,
  fontWeight: '700',
  },

  disabledButton: {
  opacity: 0.6,
  },

  /* Profile */

  profileKeyboardContainer: {
  flex: 1,
  },

  profileBackground: {
  flex: 1,
  width: '100%',
  height: '100%',
  },

  profileBackButton: {
  position: 'absolute',
  top: 38,
  left: 12,
  width: 30,
  height: 48,
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 5,
  },

  profileBackText: {
  color: '#5E1470',
  fontSize: 28,
  },

  profileSetupContent: {
  flex: 1,
  paddingHorizontal: 20,
  paddingTop: 105,
  },

  profileSetupTitle: {
  color: '#000000',
  fontSize: 36,
  fontWeight: '800',
  },

  profileSetupDescription: {
  color: '#565057',
  fontSize: 20,
  marginTop: 8,
  },

  profileImageContainer: {
  position: 'relative',
  alignSelf: 'center',
  marginTop: 40,
  },

  profileImage: {
  width: 180,
  height: 180,
  borderRadius: 90,
  backgroundColor: '#E9DDEC',
  },

  addPhotoButton: {
  position: 'absolute',
  right: 5,
  bottom: 8,
  width: 40,
  height: 40,
  borderRadius: 20,
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: '#050505',
  borderWidth: 2,
  borderColor: '#F9F5FA',
  },

  addPhotoText: {
  color: '#FFFFFF',
  fontSize: 30,
  lineHeight: 34,
  },

  profileNameRow: {
  flexDirection: 'row',
  alignItems: 'center',
  marginTop: 40,
  },

  profileNameInput: {
  flex: 1,
  height: 52,
  borderBottomWidth: 1.5,
  borderBottomColor: '#9550A4',
  color: '#211C22',
  fontSize: 17,
  paddingHorizontal: 0,
  },

 profileEmojiIcon: {
  width: 30,
  height: 30,
  marginLeft: 10,
},

  profileContinueButton: {
  position: 'absolute',
  left: 20,
  right: 20,
  bottom: 75,
  height: 56,
  borderRadius: 30,
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: '#68137B',
  },

  profileContinueText: {
  color: '#FFFFFF',
  fontSize: 17,
  fontWeight: '700',
  },
  
  buttonPressed: {
  opacity: 0.8,
  },  
  /* ---------------- BIRTH DATE SCREEN ---------------- */

birthBackground: {
  flex: 1,
  width: '100%',
  height: '100%',
},

birthBackButton: {
  position: 'absolute',
  top: 38,
  left: 12,
  width: 45,
  height: 45,
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 10,
},

birthBackText: {
  color: '#5E1470',
  fontSize: 28,
},

birthContent: {
  flex: 1,
  paddingHorizontal: 20,
  paddingTop: 105,
},

birthTitle: {
  color: '#000000',
  fontSize: 28,
  fontWeight: '800',
  textAlign: 'center',
},

birthDescription: {
  color: '#514B52',
  fontSize: 16,
  lineHeight: 22,
  textAlign: 'center',
  marginTop: 18,
  paddingHorizontal: 12,
},

birthHighlight: {
  color: '#5E1470',
  fontStyle: 'italic',
  fontWeight: '700',
},

dateField: {
  height: 55,
  borderWidth: 1,
  borderColor: '#918B93',
  borderRadius: 10,
  flexDirection: 'row',
  alignItems: 'center',
  marginTop: 85,
  paddingHorizontal: 15,
  backgroundColor: '#FFFFFF',
},

calendarIcon: {
  color: '#000000',
  fontSize: 22,
  marginRight: 16,
},

dateFieldText: {
  flex: 1,
  color: '#918B93',
  fontSize: 15,
},

selectedDateText: {
  color: '#1E1A1F',
},

birthDateContinueButton: {
  height: 54,
  borderRadius: 30,
  backgroundColor: '#5E1470',
  alignItems: 'center',
  justifyContent: 'center',
  marginTop: 58,
},

birthDateContinueText: {
  color: '#FFFFFF',
  fontSize: 16,
  fontWeight: '700',
},
/* Privacy card */

privacyCard: {
  width: '100%',
  minHeight: 88,
  marginTop: 18,
  borderRadius: 14,
  backgroundColor: '#C09BC8',
  flexDirection: 'row',
  alignItems: 'center',
  paddingHorizontal: 16,
  paddingVertical: 13,
},

privacyIconCircle: {
  width: 48,
  height: 48,
  borderRadius: 24,
  backgroundColor: '#E7CBEA',
  alignItems: 'center',
  justifyContent: 'center',
  marginRight: 12,
},

privacyIcon: {
  fontSize: 24,
},

privacyTextContainer: {
  flex: 1,
},

privacyTitle: {
  color: '#111111',
  fontSize: 14,
  fontWeight: '800',
  marginBottom: 3,
},

privacyDescription: {
  color: '#4E4052',
  fontSize: 11,
  lineHeight: 15,
},
/* ---------------- CONTACT SYNC SCREEN ---------------- */

contactsBackground: {
  flex: 1,
  width: '100%',
  height: '100%',
},

contactsBackButton: {
  position: 'absolute',
  top: 38,
  left: 12,
  width: 30,
  height: 45,
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 5,
},

contactsBackText: {
  color: '#5E1470',
  fontSize: 28,
},

contactsContent: {
  position: 'absolute',
  left: 20,
  right: 20,
  bottom: 160,
  alignItems: 'center',
},

contactsTitle: {
  color: '#000000',
  fontSize: 32,
  fontWeight: '800',
  textAlign: 'center',
},

contactsDescription: {
  color: '#000000',
  fontSize: 16,
  lineHeight: 22,
  textAlign: 'center',
  marginTop: 25,
  paddingHorizontal: 10,
},

syncContactsButton: {
  width: '100%',
  height: 54,
  borderRadius: 30,
  backgroundColor: '#5E1470',
  alignItems: 'center',
  justifyContent: 'center',
  marginTop: 48,
},

syncContactsButtonText: {
  color: '#FFFFFF',
  fontSize: 16,
  fontWeight: '700',
},

notNowButton: {
  paddingHorizontal: 30,
  paddingVertical: 14,
  marginTop: 4,
},

notNowText: {
  color: '#918B93',
  fontSize: 16,
  fontWeight: '700',
},

disabledButton: {
  opacity: 0.6,
},
/* ---------------- CHATS SCREEN ---------------- */

/* ---------------- CHATS SCREEN ---------------- */

chatsBackground: {
  flex: 1,
  width: '100%',
  height: '100%',
},

chatsPageTitle: {
  position: 'absolute',
  top: 68,
  alignSelf: 'center',
  color: '#5E1470',
  fontSize: 27,
  fontWeight: '800',
},

emptyChatContent: {
  position: 'absolute',
  left: 20,
  right: 20,

  // Controls vertical position of all text/buttons
  top: '43%',

  alignItems: 'center',
},

emptyChatTitle: {
  color: '#000000',
  fontSize: 26,
  fontWeight: '800',
  textAlign: 'center',
},

emptyChatDescription: {
  color: '#514B52',
  fontSize: 16,
  lineHeight: 23,
  textAlign: 'center',
  marginTop: 26,
},

startChatButton: {
  width: 200,
  height: 42,
  borderRadius: 25,
  backgroundColor: '#5E1470',
  alignItems: 'center',
  justifyContent: 'center',
  marginTop: 28,
},

startChatButtonText: {
  color: '#FFFFFF',
  fontSize: 15,
  fontWeight: '700',
},

inviteFriendButton: {
  paddingHorizontal: 25,
  paddingVertical: 8,
},

inviteFriendText: {
  color: '#5E1470',
  fontSize: 15,
  fontWeight: '700',
},
/* ---------------- FIND PEOPLE ---------------- */

/* ========================================
   FIND PEOPLE SCREEN
======================================== */

findPeopleScreen: {
  flex: 1,
  backgroundColor: '#FFFFFF',
},


/* SEARCH */

findSearchContainer: {
  height: 52,
  marginHorizontal: 20,
  marginTop: 28,
  marginBottom: 30,
  borderRadius: 28,
  backgroundColor: '#F2F2F5',
  flexDirection: 'row',
  alignItems: 'center',
  paddingHorizontal: 18,
},

findSearchIcon: {
  color: '#ADB4C1',
  fontSize: 27,
  marginRight: 14,
},

findSearchInput: {
  flex: 1,
  height: '100%',
  color: '#171217',
  fontSize: 16,
},


/* LIST */

findPeopleScroll: {
  paddingHorizontal: 22,
  paddingRight: 42,
},


/* NEW GROUP + NEW CONTACT */

findActionRow: {
  flexDirection: 'row',
  alignItems: 'center',
  height: 58,
},

findActionIcon: {
  width: 42,
  height: 42,
  borderRadius: 21,
  backgroundColor: '#68137B',
  alignItems: 'center',
  justifyContent: 'center',
  marginRight: 18,
},

findActionIconText: {
  color: '#FFFFFF',
  fontSize: 18,
  fontWeight: '700',
},

findActionContent: {
  flex: 1,
  height: '100%',
  justifyContent: 'center',
  borderBottomWidth: 1,
  borderBottomColor: '#D7D7D7',
},

findActionText: {
  color: '#171217',
  fontSize: 15,
},


/* CONTACT LETTER */

contactLetter: {
  color: '#9DA4AF',
  fontSize: 15,
  fontWeight: '700',
  marginTop: 38,
  marginBottom: 15,
},


/* CONTACT ROW */

findContactRow: {
  flexDirection: 'row',
  alignItems: 'center',
  minHeight: 64,
},

findContactAvatarWrapper: {
  position: 'relative',
  width: 46,
  height: 46,
  marginRight: 16,
},

findContactAvatarImage: {
  width: 46,
  height: 46,
  borderRadius: 23,
  backgroundColor: '#E7D7EA',
},

findOnlineIndicator: {
  position: 'absolute',
  right: 0,
  bottom: 0,
  width: 10,
  height: 10,
  borderRadius: 5,
  backgroundColor: '#40D68D',
  borderWidth: 2,
  borderColor: '#FFFFFF',
},

findContactDetails: {
  flex: 1,
  minHeight: 64,
  justifyContent: 'center',
  borderBottomWidth: 1,
  borderBottomColor: '#E5E5E5',
},

findContactName: {
  color: '#111111',
  fontSize: 14,
  fontWeight: '700',
},

findLastSeen: {
  color: '#A2A7B0',
  fontSize: 12,
  marginTop: 4,
},


/* ALPHABET */

alphabetBar: {
  position: 'absolute',
  right: 4,
  top: 165,
  bottom: 30,
  justifyContent: 'center',
  alignItems: 'center',
},

alphabetLetter: {
  color: '#5E1470',
  fontSize: 11,
  fontWeight: '800',
  lineHeight: 18,
},

inactiveAlphabetLetter: {
  color: '#D8CDDB',
},


/* INVITE */

inviteSection: {
  marginTop: 55,
},

inviteSectionTitle: {
  color: '#000000',
  fontSize: 15,
  fontWeight: '800',
  marginBottom: 20,
},

inviteSabi: {
  color: '#5E1470',
  fontStyle: 'italic',
},

invitePersonRow: {
  minHeight: 58,
  flexDirection: 'row',
  alignItems: 'center',
  borderBottomWidth: 1,
  borderBottomColor: '#ECECEC',
},

inviteAvatar: {
  width: 42,
  height: 42,
  borderRadius: 21,
  backgroundColor: '#F3F2F5',
  alignItems: 'center',
  justifyContent: 'center',
  marginRight: 18,
},

inviteAvatarText: {
  color: '#5E1470',
  fontSize: 17,
  fontWeight: '700',
},

invitePersonName: {
  flex: 1,
  color: '#111111',
  fontSize: 14,
  fontWeight: '700',
},

inviteButtonText: {
  color: '#5E1470',
  fontSize: 13,
  fontWeight: '700',
},


/* ========================================
   CONTACT PROFILE POPUP
======================================== */

contactModalOverlay: {
  flex: 1,
  backgroundColor:
    'rgba(0, 0, 0, 0.40)',
  justifyContent: 'center',
  alignItems: 'center',
  paddingHorizontal: 25,
},

contactActionSheet: {
  width: '100%',
  maxWidth: 360,
  backgroundColor: '#FFFFFF',
  borderRadius: 25,
  alignItems: 'center',
  paddingHorizontal: 20,
  paddingTop: 28,
  paddingBottom: 30,
},

contactModalImage: {
  width: 105,
  height: 105,
  borderRadius: 53,
  backgroundColor: '#E7D7EA',
},

contactModalName: {
  color: '#111111',
  fontSize: 20,
  fontWeight: '800',
  marginTop: 15,
},

contactModalUsername: {
  color: '#918B93',
  fontSize: 14,
  marginTop: 4,
},

contactModalStatus: {
  color: '#A2A7B0',
  fontSize: 12,
  marginTop: 4,
},

contactActionsRow: {
  width: '100%',
  flexDirection: 'row',
  justifyContent: 'space-around',
  marginTop: 30,
},

contactActionButton: {
  width: 82,
  alignItems: 'center',
},

contactActionCircle: {
  width: 54,
  height: 54,
  borderRadius: 27,
  backgroundColor: '#F0E2F3',
  alignItems: 'center',
  justifyContent: 'center',
},

contactActionIcon: {
  color: '#5E1470',
  fontSize: 23,
  fontWeight: '700',
},

contactActionText: {
  color: '#5E1470',
  fontSize: 12,
  fontWeight: '700',
  marginTop: 8,
},

/* =====================================================
   SCREEN 10 - CONVERSATION
===================================================== */

conversationScreen: {
  flex: 1,
  backgroundColor: '#FFFFFF',
},

conversationKeyboard: {
  flex: 1,
},


/* =====================================================
   HEADER
===================================================== */

chatHeader: {
  height: 125,
  backgroundColor: '#FFFFFF',
  flexDirection: 'row',
  alignItems: 'flex-end',
  paddingHorizontal: 18,
  paddingBottom: 12,
},


chatBackButton: {
  width: 40,
  height: 62,
  alignItems: 'flex-start',
  justifyContent: 'center',
},

chatProfileImageWrapper: {
  position: 'relative',
  width: 70,
  height: 70,
  marginLeft: 4,
},

chatProfileImage: {
  width: 70,
  height: 70,
  borderRadius: 35,
  backgroundColor: '#E7D7EA',
},

chatOnlineDot: {
  position: 'absolute',
  right: 2,
  bottom: 4,
  width: 11,
  height: 11,
  borderRadius: 6,
  backgroundColor: '#40D68D',
  borderWidth: 2,
  borderColor: '#FFFFFF',
},

chatHeaderInfo: {
  flex: 1,
  height: 68,
  justifyContent: 'center',
  marginLeft: 18,
},

chatContactName: {
  color: '#000000',
  fontSize: 20,
  fontWeight: '800',
},


chatContactStatus: {
  color: '#777777',
  fontSize: 18,
  marginTop: 5,
},


chatCallButton: {
  width: 52,
  height: 65,
  justifyContent: 'center',
  alignItems: 'center',
},


/* =====================================================
   CHAT BACKGROUND
===================================================== */

chatMessageBackground: {
  flex: 1,
  width: '100%',
},

chatDateBadge: {
  alignSelf: 'center',
  minWidth: 76,
  height: 23,
  borderRadius: 15,
  backgroundColor:
    'rgba(220, 216, 224, 0.75)',
  alignItems: 'center',
  justifyContent: 'center',
  marginTop: 12,

  marginBottom: 8,
},

chatDateText: {
  color: '#242124',
  fontSize: 12,
},

/* =====================================================
   MESSAGE LIST
===================================================== */

messageListContent: {
  paddingHorizontal: 20,
  paddingTop: 4,
  paddingBottom: 20,
  flexGrow: 1,
  justifyContent: 'flex-end',
},

messageRow: {
  width: '100%',
  marginVertical: 7,
},

myMessageRow: {
  alignItems: 'flex-end',
},

theirMessageRow: {
  alignItems: 'flex-start',
},

/* =====================================================
   MESSAGE BUBBLE
===================================================== */

messageBubble: {
  position: 'relative',
  maxWidth: '76%',
  minWidth: 100,
  borderRadius: 24,
  paddingHorizontal: 16,
  paddingTop: 13,
  paddingBottom: 8,
},

/* THEIR MESSAGE */

theirMessageBubble: {
  backgroundColor: '#DFB1EA',
  borderBottomLeftRadius: 5,
},

/* MY MESSAGE */

myMessageBubble: {
  backgroundColor: '#834195',
  borderBottomRightRadius: 5,
},

/* =====================================================
   MESSAGE TEXT
==================================================== */

messageText: {
  color: '#342A36',
  fontSize: 17,
  lineHeight: 23,
},

myMessageText: {
  color: '#FFFFFF',
},

/* =====================================================
   TIME + CHECK MARK
===================================================== */

messageMeta: {
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'flex-end',
  alignSelf: 'flex-end',
  marginTop: 4,
},

messageTime: {
  color: '#65576A',
  fontSize: 12,
},

myMessageTime: {
  color: '#E7CFEA',
},

/* =====================================================
   CHAT BUBBLE TAIL
===================================================== */

messageTail: {
  position: 'absolute',
  bottom: -5,
  width: 0,
  height: 0,
  borderTopWidth: 10,
  borderTopColor: 'transparent',
  borderBottomWidth: 0,
  borderBottomColor: 'transparent',
},

theirMessageTail: {
  left: -4,
  borderRightWidth: 14,
  borderRightColor: '#DFB1EA',
},

myMessageTail: {
  right: -4,
  borderLeftWidth: 14,
  borderLeftColor: '#834195',
},

/* =====================================================
   MESSAGE COMPOSER
===================================================== */

chatComposer: {
  minHeight: 110,
  backgroundColor: '#FFFFFF',
  flexDirection: 'row',
  alignItems: 'center',
  paddingLeft: 8,
  paddingRight: 10,
  paddingTop: 7,
  paddingBottom: 12,
},

/* PLUS */

chatAddButton: {
  width: 35,
  height: 46,
  alignItems: 'center',
  justifyContent: 'center',
  marginRight: 3,
},

/* MESSAGE INPUT CONTAINER */

chatInputContainer: {
  flex: 1,
  minHeight: 45,
  maxHeight: 110,
  borderWidth: 1.3,
  borderColor: '#B4B4B4',
  borderRadius: 25,
  flexDirection: 'row',
  alignItems: 'center',
  backgroundColor: '#FFFFFF',
  paddingLeft: 14,
  paddingRight: 2,
},

/* TEXT INPUT */

chatTextInput: {
  flex: 1,
  minHeight: 42,
  maxHeight: 100,
  color: '#111111',
  fontSize: 16,
  paddingTop: 8,
  paddingBottom: 8,
  paddingRight: 4,
},

/* EMOJI */

chatEmojiButton: {
  width: 40,
  height: 42,
  alignItems: 'center',
  justifyContent: 'center',
},

/* MICROPHONE */

chatMicButton: {
  width: 38,
  height: 46,
  alignItems: 'center',
  justifyContent: 'center',
  marginLeft: 2,
},

/* SEND */

chatSendButton: {
  width: 44,
  height: 44,
  borderRadius: 22,
  backgroundColor: '#5E1470',
  alignItems: 'center',
  justifyContent: 'center',
  marginLeft: 3,
},

chatSendButtonPressed: {
  opacity: 0.75,
},

/* =====================================================
   ATTACHMENT OVERLAY
===================================================== */

attachmentOverlay: {
  flex: 1,
  backgroundColor:
    'rgba(0,0,0,0.12)',
  justifyContent: 'flex-end',
},

attachmentMenu: {
  marginHorizontal: 28,
  marginBottom: 25,
  height: 95,
  borderRadius: 48,
  backgroundColor:
    'rgba(123, 91, 125, 0.94)',
  flexDirection: 'row',
  alignItems: 'center',
  paddingHorizontal: 8,
},

attachmentOption: {
  flex: 1,
  alignItems: 'center',
  justifyContent: 'center',
},

attachmentOptionIcon: {
  width: 49,
  height: 49,
  borderRadius: 25,
  alignItems: 'center',
  justifyContent: 'center',
},

attachmentOptionIconActive: {
  backgroundColor: '#68137B',
},

attachmentOptionLabel: {
  color: '#FFFFFF',
  fontSize: 12,
  marginTop: 2,
},


/* =====================================================
   COMMON SHEETS
===================================================== */

sheetOverlay: {
  flex: 1,
  backgroundColor:
    'rgba(0,0,0,0.08)',
  justifyContent: 'flex-end',
},

sheetHandle: {
  width: 88,
  height: 8,
  borderRadius: 4,
  backgroundColor: '#808080',
  alignSelf: 'center',
  marginTop: 8,
},


/* =====================================================
   GALLERY
===================================================== */

galleryOverlay: {
  flex: 1,
  justifyContent: 'flex-end',
},

gallerySheet: {
  height: '59%',
  backgroundColor: '#FFFFFF',
  borderTopLeftRadius: 28,
  borderTopRightRadius: 28,
  overflow: 'hidden',
},

galleryHeader: {
  height: 92,
  flexDirection: 'row',
  justifyContent:
    'space-between',
  alignItems: 'center',
  paddingHorizontal: 30,
},

galleryTitleRow: {
  flexDirection: 'row',
  alignItems: 'center',
},

galleryTitle: {
  fontSize: 23,
  fontWeight: '800',
  color: '#242124',
  marginRight: 7,
},

cameraTile: {
  width: CHAT_WIDTH / 3,
  height: CHAT_WIDTH / 3,
  backgroundColor: '#000000',
  justifyContent: 'center',
  alignItems: 'center',
  borderWidth: 0.5,
  borderColor: '#FFFFFF',
},

galleryImageTile: {
  width: CHAT_WIDTH / 3,
  height: CHAT_WIDTH / 3,
  position: 'relative',
  borderWidth: 0.5,
  borderColor: '#FFFFFF',
},

galleryImage: {
  width: '100%',
  height: '100%',
},

gallerySelection: {
  position: 'absolute',
  top: 9,
  right: 9,
  width: 31,
  height: 31,
  borderRadius: 16,
  borderWidth: 2,
  borderColor: '#FFFFFF',
  backgroundColor:
    'rgba(0,0,0,0.15)',
  alignItems: 'center',
  justifyContent: 'center',
},

gallerySelectionActive: {
  backgroundColor: '#3484E7',
},

gallerySelectionText: {
  color: '#FFFFFF',
  fontWeight: '700',
  fontSize: 16,
},

attachmentBottomTabs: {
  position: 'absolute',
  left: 28,
  right: 28,
  bottom: 20,
  height: 92,
  borderRadius: 46,
  flexDirection: 'row',
  alignItems: 'center',
  backgroundColor:
    'rgba(126, 93, 128, 0.94)',
},

galleryCaptionBar: {
  position: 'absolute',
  left: 28,
  right: 28,
  bottom: 22,
  height: 70,
  borderRadius: 36,
  backgroundColor:
    'rgba(106, 79, 109, 0.94)',
  flexDirection: 'row',
  alignItems: 'center',
  paddingLeft: 20,
  paddingRight: 8,
},

galleryCaptionInput: {
  flex: 1,
  height: 55,
  color: '#FFFFFF',
  fontSize: 17,
},

gallerySendButton: {
  width: 54,
  height: 54,
  borderRadius: 27,
  backgroundColor: '#68137B',
  justifyContent: 'center',
  alignItems: 'center',
  marginLeft: 9,
},


/* =====================================================
   FILE SCREEN
===================================================== */

fileSheet: {
  height: '53%',
  backgroundColor: '#FFFFFF',
  borderTopLeftRadius: 28,
  borderTopRightRadius: 28,
},

fileSheetHeader: {
  height: 92,
  paddingHorizontal: 30,
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent:
    'space-between',
},

fileSheetTitle: {
  color: '#242124',
  fontSize: 23,
  fontWeight: '800',
},

fileOptionsCard: {
  marginHorizontal: 38,
  marginTop: 5,
  borderRadius: 30,
  backgroundColor: '#F7F1F8',
  paddingHorizontal: 20,
},

fileOptionRow: {
  minHeight: 82,
  borderBottomWidth: 1,
  borderBottomColor: '#BBB5BC',
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent:
    'space-between',
},

fileOptionText: {
  color: '#343034',
  fontSize: 17,
},


/* =====================================================
   CONTACT PICKER
===================================================== */

contactPickerScreen: {
  flex: 1,
  backgroundColor: '#FFFFFF',
},

contactPickerTop: {
  flexDirection: 'row',
  alignItems: 'center',
  marginTop: 18,
  paddingHorizontal: 18,
},

contactPickerClose: {
  width: 35,
  height: 52,
  justifyContent: 'center',
},

contactPickerSearch: {
  flex: 1,
  height: 58,
  borderRadius: 30,
  backgroundColor: '#F3F3F5',
  flexDirection: 'row',
  alignItems: 'center',
  paddingHorizontal: 18,
},

contactPickerSearchInput: {
  flex: 1,
  height: '100%',
  marginLeft: 16,
  fontSize: 17,
  color: '#111111',
},

contactPickerContent: {
  paddingHorizontal: 39,
  paddingRight: 70,
  paddingBottom: 50,
},

contactPickerLetter: {
  color: '#A1A7B1',
  fontSize: 17,
  fontWeight: '800',
  marginTop: 50,
  marginBottom: 28,
},

contactPickerRow: {
  flexDirection: 'row',
  alignItems: 'center',
  minHeight: 66,
},

contactPickerAvatarContainer: {
  width: 50,
  height: 50,
  position: 'relative',
  marginRight: 17,
},

contactPickerAvatar: {
  width: 50,
  height: 50,
  borderRadius: 25,
},

contactPickerOnline: {
  position: 'absolute',
  width: 9,
  height: 9,
  borderRadius: 5,
  backgroundColor: '#35D987',
  right: 0,
  bottom: 1,
  borderWidth: 1.5,
  borderColor: '#FFFFFF',
},

contactPickerRowInfo: {
  flex: 1,
  minHeight: 66,
  borderBottomWidth: 1,
  borderBottomColor: '#C7C7C7',
  justifyContent: 'center',
},

contactPickerName: {
  fontSize: 15,
  color: '#080808',
  fontWeight: '800',
},

contactPickerStatus: {
  color: '#A5ABB6',
  fontSize: 13,
  marginTop: 4,
},

contactAlphabetBar: {
  position: 'absolute',
  right: 12,
  top: 265,
  bottom: 40,
  justifyContent: 'center',
  alignItems: 'center',
},

contactAlphabetLetter: {
  color: '#68137B',
  fontSize: 13,
  lineHeight: 19,
  fontWeight: '800',
},


/* =====================================================
   SENT IMAGES
===================================================== */

sentImagesContainer: {
  width: 300,
  marginVertical: 12,
  alignItems: 'flex-end',
},

sentImagesFan: {
  position: 'relative',
  width: 285,
  height: 195,
},

sentImageCard: {
  position: 'absolute',
  width: 122,
  height: 170,
  borderRadius: 7,
  overflow: 'hidden',
  borderWidth: 2,
  borderColor: '#68137B',
  backgroundColor: '#FFFFFF',
},

sentImage: {
  width: '100%',
  height: '100%',
  resizeMode: 'cover',
},

imageExtraOverlay: {
  ...StyleSheet.absoluteFillObject,
  backgroundColor:
    'rgba(0,0,0,0.52)',
  alignItems: 'center',
  justifyContent: 'center',
},

imageExtraText: {
  color: '#FFFFFF',
  fontSize: 27,
  fontWeight: '800',
},

sentImageCaption: {
  backgroundColor: '#834195',
  color: '#FFFFFF',
  fontSize: 15,
  paddingHorizontal: 14,
  paddingVertical: 8,
  borderRadius: 15,
},

imageMetaRow: {
  marginTop: 3,
  flexDirection: 'row',
  alignItems: 'center',
},

imageMetaText: {
  color: '#5D4E60',
  fontSize: 11,
  marginRight: 4,
},


/* =====================================================
   FILE MESSAGE BUBBLE
===================================================== */

fileMessageBubble: {
  width: 285,
  minHeight: 88,
  backgroundColor: '#834195',
  borderRadius: 22,
  borderBottomRightRadius: 4,
  paddingHorizontal: 13,
  paddingVertical: 12,
  flexDirection: 'row',
  alignItems: 'center',
  position: 'relative',
},

fileMessageIcon: {
  width: 53,
  height: 53,
  borderRadius: 14,
  backgroundColor: '#68137B',
  alignItems: 'center',
  justifyContent: 'center',
},

fileMessageInfo: {
  flex: 1,
  marginLeft: 12,
},

fileMessageName: {
  color: '#FFFFFF',
  fontSize: 15,
  fontWeight: '700',
},

fileMessageSize: {
  color: '#E2CFE6',
  fontSize: 11,
  marginTop: 5,
},

fileMessageMeta: {
  alignSelf: 'flex-end',
  flexDirection: 'row',
  alignItems: 'center',
},

fileMessageTime: {
  color: '#E5D5E8',
  fontSize: 10,
  marginRight: 3,
},

fileBubbleTail: {
  position: 'absolute',
  right: -8,
  bottom: -3,
  width: 0,
  height: 0,
  borderTopWidth: 15,
  borderTopColor: '#834195',
  borderLeftWidth: 11,
  borderLeftColor: 'transparent',
},


/* =====================================================
   SHARED CONTACT BUBBLE
===================================================== */

contactMessageBubble: {
  width: 305,
  backgroundColor: '#834195',
  borderRadius: 23,
  borderBottomRightRadius: 4,
  padding: 10,
  position: 'relative',
},

contactMessageCard: {
  minHeight: 105,
  borderRadius: 18,
  backgroundColor: '#68137B',
  flexDirection: 'row',
  alignItems: 'center',
  paddingHorizontal: 18,
},

contactMessageImage: {
  width: 64,
  height: 64,
  borderRadius: 32,
},

contactMessageDetails: {
  flex: 1,
  marginLeft: 17,
},

contactMessageName: {
  color: '#E5C8E9',
  fontSize: 18,
  fontWeight: '800',
},

contactMessagePhone: {
  color: '#FFFFFF',
  fontSize: 15,
  marginTop: 9,
},

addContactButton: {
  height: 49,
  alignItems: 'center',
  justifyContent: 'center',
},

addContactButtonText: {
  color: '#FFFFFF',
  fontSize: 14,
  fontWeight: '800',
  letterSpacing: 0.5,
},

contactMessageTail: {
  position: 'absolute',
  right: -9,
  bottom: -3,
  width: 0,
  height: 0,
  borderTopWidth: 16,
  borderTopColor: '#834195',
  borderLeftWidth: 12,
  borderLeftColor: 'transparent',
},


/* =====================================================
   CONTACT INFO SCREEN
===================================================== */

contactInfoScreen: {
  flex: 1,
  backgroundColor: '#FFFFFF',
  paddingHorizontal: 40,
},

contactInfoHeader: {
  height: 90,
  alignItems: 'center',
  justifyContent: 'center',
  position: 'relative',
},

contactInfoClose: {
  position: 'absolute',
  left: 0,
  width: 45,
  height: 45,
  justifyContent: 'center',
},

contactInfoTitle: {
  fontSize: 23,
  fontWeight: '800',
  color: '#222222',
},

contactInfoCard: {
  marginTop: 35,
  minHeight: 155,
  borderRadius: 26,
  backgroundColor: '#68137B',
  flexDirection: 'row',
  alignItems: 'center',
  paddingHorizontal: 30,
},

contactInfoImage: {
  width: 90,
  height: 90,
  borderRadius: 45,
},

contactInfoMain: {
  flex: 1,
  marginLeft: 20,
},

contactInfoName: {
  color: '#E7CAE9',
  fontWeight: '800',
  fontSize: 22,
},

contactInfoPhone: {
  color: '#FFFFFF',
  fontSize: 19,
  marginTop: 13,
},

contactInfoAction: {
  height: 78,
  justifyContent: 'center',
  borderBottomWidth: 1,
  borderBottomColor: '#D1CCD2',
},

contactInfoActionText: {
  color: '#68137B',
  fontSize: 18,
  fontWeight: '800',
},

mobileNumberSection: {
  marginTop: 70,
  paddingBottom: 14,
  borderBottomWidth: 1,
  borderBottomColor: '#D1CCD2',
},

mobileNumberLabel: {
  color: '#68137B',
  fontSize: 18,
  fontWeight: '800',
},

mobileNumber: {
  color: '#111111',
  fontSize: 15,
  fontWeight: '700',
  marginTop: 9,
},


/* =====================================================
   VOICE RECORDING COMPOSER
===================================================== */

recordingComposer: {
  minHeight: 70,
  backgroundColor: '#FFFFFF',
  flexDirection: 'row',
  alignItems: 'center',
  paddingHorizontal: 10,
  paddingVertical: 9,
},

cancelRecordingButton: {
  width: 44,
  height: 44,
  alignItems: 'center',
  justifyContent: 'center',
},

recordingCenter: {
  flex: 1,
  height: 46,
  borderRadius: 24,
  backgroundColor: '#F5ECF6',
  flexDirection: 'row',
  alignItems: 'center',
  paddingHorizontal: 15,
},

recordingDot: {
  width: 10,
  height: 10,
  borderRadius: 5,
  backgroundColor: '#E44355',
  marginRight: 9,
},

recordingTime: {
  color: '#68137B',
  fontSize: 15,
  fontWeight: '700',
},

recordingText: {
  marginLeft: 12,
  color: '#8B7C8E',
  fontSize: 14,
},

recordingSendButton: {
  width: 45,
  height: 45,
  borderRadius: 23,
  backgroundColor: '#68137B',
  justifyContent: 'center',
  alignItems: 'center',
  marginLeft: 7,
},


/* =====================================================
   SENT VOICE NOTE
===================================================== */

voiceMessageBubble: {
  width: 285,
  minHeight: 84,
  backgroundColor: '#834195',
  borderRadius: 22,
  borderBottomRightRadius: 4,
  flexDirection: 'row',
  alignItems: 'center',
  paddingHorizontal: 13,
  paddingVertical: 12,
  position: 'relative',
},

voiceMessageAvatar: {
  width: 40,
  height: 40,
  borderRadius: 20,
},

voicePlayButton: {
  width: 31,
  alignItems: 'center',
  justifyContent: 'center',
},

voiceWaveArea: {
  flex: 1,
},

voiceWaveform: {
  height: 42,
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
},

voiceWaveBar: {
  width: 3,
  borderRadius: 2,
  backgroundColor: '#D6B6DD',
},

voiceWaveBarPlayed: {
  backgroundColor: '#FFFFFF',
},

voiceDurationRow: {
  flexDirection: 'row',
  alignItems: 'center',
  marginTop: 1,
},

voiceDuration: {
  color: '#D8C2DC',
  fontSize: 12,
},

voiceMessageTime: {
  color: '#E7D4EA',
  fontSize: 12,
  marginLeft: 'auto',
  marginRight: 5,
},

voiceBubbleTail: {
  position: 'absolute',
  right: -9,
  bottom: -3,
  width: 0,
  height: 0,
  borderTopWidth: 16,
  borderTopColor: '#834195',
  borderLeftWidth: 12,
  borderLeftColor: 'transparent',
},

/* =====================================================
   SCREEN 11 - CHAT LIST
===================================================== */

chatListScreen: {
  flex: 1,
  backgroundColor: '#F8F2F9',
},


/* TITLE */

chatListTitle: {
  color: '#5E1470',
  fontSize: 31,
  fontWeight: '800',
  marginLeft: 20,
  marginTop: 30,
},


/* SEARCH */

chatListSearch: {
  height: 52,
  marginHorizontal: 20,
  marginTop: 16,
  borderRadius: 28,
  backgroundColor: '#FFFFFF',
  flexDirection: 'row',
  alignItems: 'center',
  paddingHorizontal: 20,
},

chatListSearchInput: {
  flex: 1,
  height: '100%',
  marginLeft: 14,
  color: '#111111',
  fontSize: 16,
},

/* FILTERS */

chatFilterRow: {
  flexDirection: 'row',
  alignItems: 'center',
  marginHorizontal: 20,
  marginTop: 30,
  gap: 12,
},

chatFilterButton: {
  minWidth: 73,
  height: 36,
  paddingHorizontal: 18,
  borderRadius: 20,
  borderWidth: 1,
  borderColor: '#5E1470',
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: 'transparent',
},

chatFilterActive: {
  backgroundColor: '#FFFFFF',
},

chatFilterText: {
  color: '#4C424E',
  fontSize: 14,
},

/* LIST */

chatListContent: {
  paddingHorizontal: 20,
  paddingTop: 28,
  paddingBottom: 110,
},

chatListRow: {
  minHeight: 84,
  flexDirection: 'row',
  alignItems: 'center',
},


/* PROFILE */

chatListAvatarWrapper: {
  position: 'relative',
  width: 62,
  height: 62,
  marginRight: 15,
},


chatListAvatar: {
  width: 62,
  height: 62,
  borderRadius: 31,
  backgroundColor: '#E6DAE8',
},


chatListOnlineDot: {
  position: 'absolute',
  right: 3,
  bottom: 4,
  width: 10,
  height: 10,
  borderRadius: 5,
  backgroundColor: '#31D77B',
  borderWidth: 2,
  borderColor: '#FFFFFF',
},

/* CONTACT DETAILS */

chatListMainContent: {
  flex: 1,
  minHeight: 84,
  justifyContent: 'center',
  borderBottomWidth: 1,
  borderBottomColor: '#D5CED7',
},

chatListName: {
  color: '#111111',

  fontSize: 16,

  fontWeight: '800',
},

chatListPreview: {
  color: '#333033',
  fontSize: 14,
  marginTop: 4,
  paddingRight: 8,
},

/* RIGHT */

chatListRight: {
  width: 55,
  minHeight: 84,
  alignItems: 'flex-end',
  justifyContent: 'center',
  borderBottomWidth: 1,
  borderBottomColor: '#D5CED7',
},

chatListTime: {
  color: '#4E4650',
  fontSize: 9,
  marginBottom: 7,
},

chatUnreadBadge: {
  minWidth: 17,
  height: 17,
  borderRadius: 9,
  backgroundColor: '#68137B',
  paddingHorizontal: 4,
  alignItems: 'center',
  justifyContent: 'center',
},

chatUnreadText: {
  color: '#FFFFFF',
  fontSize: 9,
  fontWeight: '700',
},

/* =====================================================
   BOTTOM NAV
===================================================== */

bottomNavigation: {
  position: 'absolute',
  left: 18,
  right: 18,
  bottom: 30,
  height: 72,
  borderRadius: 38,
  backgroundColor: '#FFFFFF',
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-around',
  paddingHorizontal: 8,
},

bottomNavItem: {
  flex: 1,
  alignItems: 'center',
  justifyContent: 'center',
},


activeNavCircle: {
  width: 32,
  height: 32,
  borderRadius: 16,
  backgroundColor: '#5E1470',
  alignItems: 'center',
  justifyContent: 'center',
},

activeNavText: {
  color: '#5E1470',
  fontSize: 11,
  marginTop: 4,
},


bottomNavText: {
  color: '#5E1470',
  fontSize: 11,
  marginTop: 5,
},
/* =====================================================
   NEW GROUP - PARTICIPANT SELECTION
===================================================== */

newGroupParticipantsScreen: {
  flex: 1,
  backgroundColor: '#FAF5FB',
},

newGroupParticipantsHeader: {
  height: 110,
  backgroundColor: '#FFFFFF',
  flexDirection: 'row',
  alignItems: 'center',
  paddingHorizontal: 28,
},

newGroupClose: {
  width: 45,
},

newGroupHeaderText: {
  flex: 1,
},

newGroupParticipantsTitle: {
  color: '#211C22',
  fontSize: 27,
  fontWeight: '800',
},

newGroupParticipantsSubtitle: {
  color: '#625862',
  fontSize: 17,
  marginTop: 2,
},

newGroupNext: {
  color: '#5E1470',
  fontSize: 18,
  fontWeight: '800',
},

newGroupSearch: {
  height: 63,
  marginHorizontal: 30,
  marginTop: 18,
  borderRadius: 18,
  backgroundColor: '#FFFFFF',
  flexDirection: 'row',
  alignItems: 'center',
  paddingHorizontal: 22,
},

newGroupSearchInput: {
  flex: 1,
  height: '100%',
  fontSize: 18,
  color: '#211C22',
  marginLeft: 18,
},

selectedParticipantsRow: {
  paddingHorizontal: 31,
  paddingTop: 25,
  paddingBottom: 25,
},

selectedParticipant: {
  width: 90,
  marginRight: 10,
  alignItems: 'center',
},

selectedParticipantImageWrapper: {
  position: 'relative',
},

selectedParticipantImage: {
  width: 57,
  height: 57,
  borderRadius: 29,
},

selectedParticipantRemove: {
  position: 'absolute',
  right: -8,
  bottom: -3,
  width: 28,
  height: 28,
  borderRadius: 14,
  backgroundColor: '#FFFFFF',
  alignItems: 'center',
  justifyContent: 'center',
},

selectedParticipantName: {
  color: '#211C22',
  fontSize: 12,
  marginTop: 7,
},

groupContactsCard: {
  marginHorizontal: 30,
  borderRadius: 22,
  overflow: 'hidden',
  backgroundColor: '#FFFFFF',
},

groupContactsSectionTitle: {
  backgroundColor: '#FAECFA',
  paddingHorizontal: 32,
  paddingVertical: 15,
  color: '#625563',
  fontSize: 14,
},

groupContactRow: {
  minHeight: 75,
  flexDirection: 'row',
  alignItems: 'center',
  paddingHorizontal: 30,
  borderBottomWidth: 1,
  borderBottomColor: '#EEE8EF',
},

groupContactAvatar: {
  width: 48,
  height: 48,
  borderRadius: 24,
},

groupContactInfo: {
  flex: 1,
  marginLeft: 18,
},

groupContactName: {
  fontSize: 18,
  color: '#211C22',
},

groupContactStatus: {
  color: '#625563',
  fontSize: 14,
  marginTop: 3,
},

groupSelectCircle: {
  width: 31,
  height: 31,
  borderRadius: 16,
  borderWidth: 2,
  borderColor: '#D7C6D8',
  alignItems: 'center',
  justifyContent: 'center',
},

groupSelectCircleActive: {
  backgroundColor: '#5E1470',
  borderColor: '#5E1470',
},

groupFloatingNext: {
  position: 'absolute',
  right: 35,
  bottom: 34,
  width: 70,
  height: 70,
  borderRadius: 21,
  backgroundColor: '#5E1470',
  alignItems: 'center',
  justifyContent: 'center',
},


/* =====================================================
   GROUP DETAILS
===================================================== */

groupDetailsScreen: {
  flex: 1,
  backgroundColor: '#FBF5FC',
},

groupDetailsHeader: {
  height: 90,
  backgroundColor: '#FFFFFF',
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
  paddingHorizontal: 35,
},

groupDetailsTitle: {
  color: '#68137B',
  fontSize: 25,
  fontWeight: '800',
},

groupDetailsScroll: {
  paddingHorizontal: 40,
  paddingTop: 55,
  paddingBottom: 60,
},

groupDetailsCard: {
  minHeight: 290,
  borderRadius: 20,
  backgroundColor: '#FFFFFF',
  alignItems: 'center',
  paddingTop: 30,
  paddingHorizontal: 30,
},

groupPhotoButton: {
  width: 115,
  height: 115,
  borderRadius: 58,
  backgroundColor: '#F6E8F6',
  alignItems: 'center',
  justifyContent: 'center',
  position: 'relative',
},

groupChosenPhoto: {
  width: 115,
  height: 115,
  borderRadius: 58,
},

groupCameraPlus: {
  position: 'absolute',
  top: 32,
  right: 31,
},

groupNameInput: {
  width: '100%',
  height: 60,
  marginTop: 35,
  paddingHorizontal: 20,
  borderWidth: 1.2,
  borderColor: '#CEB9CF',
  borderRadius: 12,
  fontSize: 17,
  color: '#211C22',
},

groupParticipantCount: {
  color: '#665C69',
  fontSize: 15,
  marginTop: 32,
  marginBottom: 18,
},

groupParticipantsCard: {
  backgroundColor: '#FFFFFF',
  borderRadius: 20,
  overflow: 'hidden',
},

groupDetailsParticipantRow: {
  minHeight: 82,
  flexDirection: 'row',
  alignItems: 'center',
  paddingHorizontal: 28,
},

groupDetailsParticipantBorder: {
  borderBottomWidth: 1,
  borderBottomColor: '#ECE7ED',
},

groupDetailsParticipantImage: {
  width: 48,
  height: 48,
  borderRadius: 24,
},

groupDetailsParticipantName: {
  flex: 1,
  marginLeft: 20,
  fontSize: 17,
  color: '#211C22',
},

addMoreParticipantsRow: {
  minHeight: 90,
  flexDirection: 'row',
  alignItems: 'center',
  paddingHorizontal: 27,
},

addMoreParticipantsIcon: {
  width: 48,
  height: 48,
  borderRadius: 24,
  backgroundColor: '#FAEAFB',
  alignItems: 'center',
  justifyContent: 'center',
},

addMoreParticipantsText: {
  color: '#5E1470',
  fontSize: 17,
  marginLeft: 20,
},

createGroupButton: {
  height: 58,
  borderRadius: 30,
  backgroundColor: '#5E1470',
  alignItems: 'center',
  justifyContent: 'center',
  marginTop: 58,
},

createGroupButtonText: {
  color: '#FFFFFF',
  fontSize: 17,
  fontWeight: '700',
},


/* =====================================================
   GROUP CREATED
===================================================== */

groupCreatedScreen: {
  flex: 1,
  backgroundColor: '#FBF5FC',
},

groupCreatedContent: {
  flex: 1,
  alignItems: 'center',
  paddingHorizontal: 30,
  paddingTop: 190,
},

groupSuccessArtwork: {
  width: 245,
  height: 235,
  alignItems: 'center',
  justifyContent: 'center',
},

groupSuccessPeopleCircle: {
  width: 190,
  height: 190,
  borderRadius: 95,
  backgroundColor: '#8C43D2',
  alignItems: 'center',
  justifyContent: 'center',
},

groupSuccessCheck: {
  position: 'absolute',
  bottom: 5,
  width: 82,
  height: 82,
  borderRadius: 41,
  backgroundColor: '#32C556',
  borderWidth: 5,
  borderColor: '#FBF5FC',
  alignItems: 'center',
  justifyContent: 'center',
},

groupCreatedTitle: {
  marginTop: 20,
  color: '#211C22',
  fontSize: 29,
  fontWeight: '800',
  textAlign: 'center',
},

groupCreatedDescription: {
  color: '#655A67',
  fontSize: 18,
  lineHeight: 26,
  textAlign: 'center',
  marginTop: 18,
},

startGroupChatButton: {
  width: '100%',
  height: 62,
  borderRadius: 32,
  backgroundColor: '#68137B',
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
  marginTop: 65,
},

startGroupChatText: {
  color: '#FFFFFF',
  fontSize: 18,
  fontWeight: '800',
  marginLeft: 12,
},

shareGroupInviteButton: {
  width: '100%',
  height: 62,
  borderRadius: 32,
  backgroundColor: '#E2AFE9',
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
  marginTop: 18,
},

shareGroupInviteText: {
  color: '#5E1470',
  fontSize: 18,
  fontWeight: '800',
  marginLeft: 12,
},


/* =====================================================
   GROUP CONVERSATION
===================================================== */

groupConversationScreen: {
  flex: 1,
  backgroundColor: '#FFFFFF',
},

groupConversationHeader: {
  height: 108,
  paddingHorizontal: 20,
  flexDirection: 'row',
  alignItems: 'flex-end',
  paddingBottom: 11,
  backgroundColor: '#FFFFFF',
},

groupConversationBack: {
  width: 43,
  height: 65,
  justifyContent: 'center',
},

groupConversationAvatar: {
  width: 70,
  height: 70,
  borderRadius: 35,
  backgroundColor: '#E0B1EA',
  alignItems: 'center',
  justifyContent: 'center',
},

groupConversationAvatarImage: {
  width: 70,
  height: 70,
  borderRadius: 35,
},

groupConversationInfo: {
  flex: 1,
  height: 67,
  marginLeft: 18,
  justifyContent: 'center',
},

groupConversationName: {
  color: '#111111',
  fontSize: 21,
  fontWeight: '800',
},

groupConversationMembers: {
  color: '#777077',
  fontSize: 17,
  marginTop: 5,
},

groupConversationBackground: {
  flex: 1,
  width: '100%',
},

groupMessageList: {
  paddingHorizontal: 20,
  paddingBottom: 20,
},

groupMyMessageRow: {
  width: '100%',
  alignItems: 'flex-end',
  marginVertical: 6,
},

groupMyMessageBubble: {
  maxWidth: '76%',
  backgroundColor: '#834195',
  borderRadius: 22,
  borderBottomRightRadius: 4,
  paddingHorizontal: 15,
  paddingVertical: 11,
},

groupMyMessageText: {
  color: '#FFFFFF',
  fontSize: 17,
  lineHeight: 23,
},

groupMessageMeta: {
  alignSelf: 'flex-end',
  flexDirection: 'row',
  alignItems: 'center',
  marginTop: 4,
},

groupMessageTime: {
  color: '#E7D4EA',
  fontSize: 11,
  marginRight: 4,
},

groupComposer: {
  minHeight: 70,
  flexDirection: 'row',
  alignItems: 'center',
  backgroundColor: '#FFFFFF',
  paddingHorizontal: 8,
  paddingBottom: 10,
  gap: 7,
},

groupComposerInput: {
  flex: 1,
  minHeight: 44,
  maxHeight: 100,
  borderWidth: 1.2,
  borderColor: '#B6B1B7',
  borderRadius: 24,
  flexDirection: 'row',
  alignItems: 'center',
  paddingHorizontal: 13,
},

groupComposerTextInput: {
  flex: 1,
  minHeight: 42,
  maxHeight: 95,
  color: '#111111',
  fontSize: 16,
},

groupComposerSend: {
  width: 45,
  height: 45,
  borderRadius: 23,
  backgroundColor: '#5E1470',
  alignItems: 'center',
  justifyContent: 'center',
},
/* =====================================================
   CONTACT PROFILE
===================================================== */

contactProfileScreen: {
  flex: 1,
  backgroundColor: '#FBF5FC',
},

contactProfileScroll: {
  paddingHorizontal: 28,
  paddingTop: 45,
  paddingBottom: 70,
},

contactProfileBack: {
  position: 'absolute',
  left: 12,
  top: 34,
  width: 45,
  height: 45,
  zIndex: 10,
},

contactProfileLargeImage: {
  width: 145,
  height: 145,
  borderRadius: 73,
  alignSelf: 'center',
  marginTop: 25,
},

contactProfileName: {
  textAlign: 'center',
  color: '#111111',
  fontSize: 27,
  fontWeight: '800',
  marginTop: 22,
},

contactProfileLastSeen: {
  textAlign: 'center',
  color: '#716B72',
  fontSize: 20,
  marginTop: 6,
},

contactProfileActions: {
  flexDirection: 'row',
  gap: 12,
  marginTop: 27,
},

profileActionBox: {
  flex: 1,
  height: 115,
  borderRadius: 18,
  backgroundColor: '#FFFFFF',
  alignItems: 'center',
  justifyContent: 'center',
},

profileActionText: {
  color: '#211C22',
  fontSize: 15,
  marginTop: 10,
},

contactProfileCard: {
  marginTop: 28,
  borderRadius: 18,
  backgroundColor: '#FFFFFF',
  overflow: 'hidden',
},

profileMenuRow: {
  minHeight: 68,
  flexDirection: 'row',
  alignItems: 'center',
  paddingHorizontal: 24,
  borderBottomWidth: 1,
  borderBottomColor: '#E8E3E9',
},

profileMenuRowNoBorder: {
  borderBottomWidth: 0,
},

profileMenuText: {
  flex: 1,
  marginLeft: 20,
  color: '#211C22',
  fontSize: 17,
},

profileMenuCount: {
  color: '#8C858D',
  fontSize: 16,
  marginRight: 8,
},

groupCommonTitle: {
  color: '#211C22',
  fontSize: 17,
  marginTop: 28,
  marginLeft: 3,
},

commonGroupRow: {
  minHeight: 72,
  flexDirection: 'row',
  alignItems: 'center',
  paddingHorizontal: 20,
  borderBottomWidth: 1,
  borderBottomColor: '#E8E3E9',
},

createGroupProfileIcon: {
  width: 48,
  height: 48,
  borderRadius: 24,
  backgroundColor: '#F6F4F6',
  alignItems: 'center',
  justifyContent: 'center',
  marginRight: 17,
},

commonGroupAvatar: {
  width: 48,
  height: 48,
  borderRadius: 24,
  backgroundColor: '#AFB2BD',
  alignItems: 'center',
  justifyContent: 'center',
  marginRight: 17,
},

commonGroupAvatarImage: {
  width: 48,
  height: 48,
  borderRadius: 24,
},

commonGroupName: {
  color: '#211C22',
  fontSize: 17,
},

commonGroupMembers: {
  color: '#8E888F',
  fontSize: 13,
  marginTop: 3,
},

profileTextAction: {
  minHeight: 70,
  justifyContent: 'center',
  paddingHorizontal: 25,
  borderBottomWidth: 1,
  borderBottomColor: '#E8E3E9',
},

profileTextActionLast: {
  borderBottomWidth: 0,
},

profileTextActionText: {
  color: '#68137B',
  fontSize: 17,
},

profileDangerText: {
  color: '#F01846',
},


/* =====================================================
   AUDIO CALL
===================================================== */

audioCallScreen: {
  flex: 1,
  alignItems: 'center',
},

encryptionBadge: {
  marginTop: 85,
  paddingHorizontal: 18,
  height: 38,
  borderRadius: 20,
  backgroundColor:
    'rgba(240,235,241,0.9)',
  flexDirection: 'row',
  alignItems: 'center',
},

encryptionText: {
  color: '#625A64',
  fontSize: 15,
  marginLeft: 7,
},

callProfileImage: {
  width: 185,
  height: 185,
  borderRadius: 93,
  marginTop: 110,
},

callContactName: {
  color: '#211C22',
  fontSize: 37,
  fontWeight: '800',
  marginTop: 35,
},

callTimerRow: {
  flexDirection: 'row',
  alignItems: 'center',
  marginTop: 10,
},

callConnectedDot: {
  width: 11,
  height: 11,
  borderRadius: 6,
  backgroundColor: '#68137B',
  marginRight: 12,
},

callTimer: {
  color: '#706A72',
  fontSize: 22,
},

callActionsRow: {
  position: 'absolute',
  left: 35,
  right: 35,
  bottom: 185,
  flexDirection: 'row',
  justifyContent: 'space-between',
},

callAction: {
  alignItems: 'center',
},

callActionCircle: {
  width: 76,
  height: 76,
  borderRadius: 38,
  backgroundColor: '#EFE8F0',
  alignItems: 'center',
  justifyContent: 'center',
},

callActionCircleActive: {
  backgroundColor: '#FFFFFF',
},

callActionLabel: {
  color: '#625A64',
  fontSize: 15,
  marginTop: 12,
},

endCallButton: {
  position: 'absolute',
  bottom: 56,
  width: 92,
  height: 92,
  borderRadius: 46,
  backgroundColor: '#CD161B',
  alignItems: 'center',
  justifyContent: 'center',
},


/* =====================================================
   SEARCH
===================================================== */

messageSearchScreen: {
  flex: 1,
  backgroundColor: '#FFFFFF',
},

searchHeader: {
  paddingHorizontal: 35,
  paddingTop: 45,
  paddingBottom: 18,
  flexDirection: 'row',
  alignItems: 'center',
  gap: 25,
},

messageSearchBox: {
  flex: 1,
  height: 60,
  borderRadius: 31,
  backgroundColor: '#FAF1FA',
  flexDirection: 'row',
  alignItems: 'center',
  paddingHorizontal: 20,
},

messageSearchInput: {
  flex: 1,
  fontSize: 18,
  color: '#211C22',
},

searchResultCount: {
  color: '#625A64',
  fontSize: 16,
  marginHorizontal: 47,
  marginBottom: 15,
},

searchResultsList: {
  paddingHorizontal: 30,
  paddingTop: 50,
  paddingBottom: 50,
},

searchResultCard: {
  minHeight: 118,
  backgroundColor: '#FFFFFF',
  borderRadius: 18,
  marginBottom: 15,
  paddingHorizontal: 20,
  paddingVertical: 18,
  flexDirection: 'row',
  gap: 18,
},

searchResultAvatar: {
  width: 48,
  height: 48,
  borderRadius: 24,
},

searchResultTop: {
  flexDirection: 'row',
  justifyContent: 'space-between',
},

searchResultSender: {
  color: '#211C22',
  fontSize: 17,
},

searchResultDate: {
  color: '#625A64',
  fontSize: 14,
},

searchResultMessage: {
  color: '#625A64',
  fontSize: 16,
  lineHeight: 24,
  marginTop: 8,
},

searchHighlight: {
  color: '#68137B',
  backgroundColor: '#E4CDE7',
  fontWeight: '800',
},


/* =====================================================
   NOTIFICATIONS
===================================================== */

notificationScreen: {
  flex: 1,
  backgroundColor: '#FBF5FC',
},

notificationHeader: {
  height: 78,
  backgroundColor: '#FFFFFF',

  flexDirection: 'row',
  alignItems: 'center',

  paddingHorizontal: 14,

  position: 'relative',

  zIndex: 100,
  elevation: 10,
},

notificationBackButton: {
  width: 52,
  height: 52,

  alignItems: 'center',
  justifyContent: 'center',

  zIndex: 999,
  elevation: 20,
},

notificationHeaderTitle: {
  flex: 1,

  textAlign: 'center',

  color: '#68137B',

  fontSize: 24,
  fontWeight: '800',
},

notificationHeaderSpacer: {
  width: 52,
  height: 52,
},

notificationProfileImage: {
  width: 120,
  height: 120,
  borderRadius: 60,
  alignSelf: 'center',
  marginTop: 20,
},

notificationName: {
  textAlign: 'center',
  color: '#111111',
  fontSize: 26,
  fontWeight: '800',
  marginTop: 20,
},

notificationSubtitle: {
  textAlign: 'center',
  color: '#716B72',
  fontSize: 19,
  marginTop: 3,
},

notificationCard: {
  marginHorizontal: 50,
  marginTop: 35,
  backgroundColor: '#FFFFFF',
  borderRadius: 20,
  overflow: 'hidden',
},

settingsRow: {
  minHeight: 78,
  flexDirection: 'row',
  alignItems: 'center',
  paddingHorizontal: 26,
  borderBottomWidth: 1,
  borderBottomColor: '#ECE8EC',
},

settingsRowLast: {
  borderBottomWidth: 0,
},

settingsRowText: {
  flex: 1,
  marginLeft: 24,
  fontSize: 17,
  color: '#211C22',
},

settingsRowRightText: {
  color: '#716B72',
  fontSize: 15,
},

customSwitch: {
  width: 55,
  height: 28,
  borderRadius: 14,
  backgroundColor: '#929292',
  justifyContent: 'center',
  paddingHorizontal: 3,
},

customSwitchActive: {
  backgroundColor: '#68137B',
},

customSwitchKnob: {
  width: 22,
  height: 22,
  borderRadius: 11,
  backgroundColor: '#FFFFFF',
},

customSwitchKnobActive: {
  alignSelf: 'flex-end',
},


/* =====================================================
   MEDIA
===================================================== */

mediaScreen: {
  flex: 1,
  backgroundColor: '#FBF5FC',
},

mediaHeader: {
  height: 92,
  backgroundColor: '#FFFFFF',
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
  paddingHorizontal: 38,
},

mediaHeaderTitle: {
  color: '#68137B',
  fontSize: 24,
  fontWeight: '800',
},

mediaTabs: {
  height: 75,
  marginHorizontal: 40,
  marginTop: 34,
  borderWidth: 1,
  borderColor: '#E3D5E4',
  borderRadius: 15,
  flexDirection: 'row',
  padding: 7,
},

mediaTab: {
  flex: 1,
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: 12,
},

mediaTabActive: {
  backgroundColor: '#5E1470',
},

mediaTabText: {
  color: '#625A64',
  fontSize: 17,
},

mediaTabTextActive: {
  color: '#FFFFFF',
},

mediaGridImage: {
  width:
    (Dimensions.get(
      'window'
    ).width -
      86) /
    3,
  height:
    (Dimensions.get(
      'window'
    ).width -
      86) /
    3,
  margin: 1,
},

linkList: {
  paddingHorizontal: 40,
  paddingTop: 35,
},

linkCard: {
  minHeight: 95,
  backgroundColor: '#FFFFFF',
  borderRadius: 18,
  marginBottom: 18,
  paddingHorizontal: 20,
  flexDirection: 'row',
  alignItems: 'center',
},

linkPreview: {
  width: 62,
  height: 62,
  borderRadius: 12,
  backgroundColor: '#F0E3F0',
  alignItems: 'center',
  justifyContent: 'center',
  marginRight: 20,
},

linkTitle: {
  maxWidth: 260,
  color: '#211C22',
  fontSize: 17,
},

linkDomain: {
  color: '#625A64',
  fontSize: 14,
  marginTop: 5,
},

docsList: {
  paddingHorizontal: 38,
  paddingTop: 34,
},

docRow: {
  minHeight: 100,
  backgroundColor: '#FFFFFF',
  borderBottomWidth: 1,
  borderBottomColor: '#E6DEE7',
  paddingHorizontal: 25,
  flexDirection: 'row',
  alignItems: 'center',
},

docIconBox: {
  width: 55,
  height: 55,
  borderRadius: 8,
  backgroundColor: '#F1E3F2',
  alignItems: 'center',
  justifyContent: 'center',
  marginRight: 20,
},

docName: {
  color: '#211C22',
  fontSize: 17,
},

docMeta: {
  color: '#625A64',
  fontSize: 14,
  marginTop: 5,
},

emptyDataText: {
  textAlign: 'center',
  color: '#8D858E',
  fontSize: 16,
  marginTop: 60,
},


/* =====================================================
   STARRED MESSAGES
===================================================== */

starredScreen: {
  flex: 1,
  backgroundColor: '#FBF5FC',
},

starredHeader: {
  height: 120,
  backgroundColor: '#FFFFFF',
  paddingHorizontal: 38,
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
},

starredTitle: {
  color: '#5E1470',
  fontSize: 23,
  fontWeight: '800',
},

starredHelp: {
  textAlign: 'center',
  color: '#625A64',
  fontSize: 15,
  marginTop: 35,
},

starredList: {
  paddingHorizontal: 40,
  paddingTop: 28,
  paddingBottom: 60,
},

starredCard: {
  minHeight: 150,
  borderRadius: 18,
  backgroundColor: '#FFFFFF',
  marginBottom: 18,
  padding: 20,
},

starredTopRow: {
  flexDirection: 'row',
  alignItems: 'center',
},

starredAvatar: {
  width: 48,
  height: 48,
  borderRadius: 24,
  marginRight: 17,
},

starredSender: {
  color: '#211C22',
  fontSize: 17,
},

starredDate: {
  color: '#625A64',
  fontSize: 14,
  marginTop: 3,
},

starredMessage: {
  color: '#211C22',
  fontSize: 17,
  lineHeight: 25,
  marginTop: 20,
},
/* =====================================================
   EMOJI PICKER
===================================================== */

emojiModalOverlay: {
  flex: 1,

  backgroundColor:
    'rgba(0,0,0,0.20)',

  justifyContent:
    'flex-end',
},


emojiPickerContainer: {
  height: 390,

  backgroundColor:
    '#FFFFFF',

  borderTopLeftRadius:
    28,

  borderTopRightRadius:
    28,

  paddingTop: 10,

  overflow: 'hidden',
},


emojiPickerHeader: {
  height: 54,

  flexDirection:
    'row',

  alignItems: 'center',

  justifyContent:
    'space-between',

  paddingHorizontal:
    22,
},


emojiPickerTitle: {
  color: '#68137B',

  fontSize: 19,

  fontWeight: '800',
},


emojiCloseButton: {
  width: 40,

  height: 40,

  alignItems:
    'center',

  justifyContent:
    'center',
},


emojiCategories: {
  height: 48,

  flexDirection:
    'row',

  alignItems:
    'center',

  justifyContent:
    'space-around',

  borderBottomWidth:
    1,

  borderBottomColor:
    '#EEE7EF',

  marginHorizontal:
    14,
},


emojiCategoryIcon: {
  fontSize: 23,
},


emojiGrid: {
  paddingHorizontal:
    10,

  paddingVertical:
    12,

  paddingBottom: 35,
},


emojiButton: {
  flex: 1,

  height: 48,

  alignItems:
    'center',

  justifyContent:
    'center',
},


emojiCharacter: {
  fontSize: 28,
},


/* =====================================================
   PROFILE EMOJI
===================================================== */

profileEmojiButton: {
  width: 48,

  height: 52,

  marginLeft: 8,

  alignItems:
    'center',

  justifyContent:
    'center',
},


/* =====================================================
   CHAT EMOJI
===================================================== */

chatEmojiButton: {
  width: 40,

  height: 42,

  alignItems:
    'center',

  justifyContent:
    'center',
},
 /* =====================================================
   SCREEN 3 - PHONE NUMBER
===================================================== */

phoneKeyboardContainer: {
  flex: 1,
  backgroundColor: '#FAF6FB',
},

phoneBackground: {
  flex: 1,
  width: '100%',
  height: '100%',
},

phoneBackButton: {
  position: 'absolute',
  top: 42,
  left: 12,
  width: 45,
  height: 45,
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 20,
},

phoneContent: {
  flex: 1,
  paddingHorizontal: 20,

  /*
    This moves your text down so the
    background artwork remains above it.
  */
  paddingTop: 400,
},

phoneTitle: {
  color: '#111111',
  fontSize: 30,
  lineHeight: 37,
  fontWeight: '800',
},

phoneTitleHighlight: {
  color: '#68137B',
  fontStyle: 'italic',
  fontWeight: '900',
},

phoneDescription: {
  color: '#575057',
  fontSize: 16,
  lineHeight: 22,
  marginTop: 18,
  maxWidth: 350,
},


/* =====================================================
   PHONE NUMBER INPUT
===================================================== */

phoneInputRow: {
  width: '100%',
  height: 62,

  flexDirection: 'row',
  alignItems: 'center',

  marginTop: 42,

  borderBottomWidth: 1.4,
  borderBottomColor: '#9550A4',
},

countrySelector: {
  height: 60,

  flexDirection: 'row',
  alignItems: 'center',

  paddingRight: 12,

  marginRight: 12,

  borderRightWidth: 1,
  borderRightColor: '#DDD1DF',
},

countryFlag: {
  fontSize: 25,
  marginRight: 7,
},

countryCode: {
  color: '#211C22',
  fontSize: 16,
  fontWeight: '600',
  marginRight: 5,
},

phoneInput: {
  flex: 1,
  height: 60,

  color: '#211C22',

  fontSize: 17,

  paddingHorizontal: 4,
},

/* =====================================================
   CONTINUE BUTTON
===================================================== */

phoneContinueButton: {
  width: '100%',
  height: 56,

  borderRadius: 30,

  backgroundColor: '#68137B',

  alignItems: 'center',

  justifyContent: 'center',

  marginTop: 42,
},

phoneContinueText: {
  color: '#FFFFFF',
  fontSize: 17,
  fontWeight: '700',
},
});

export default styles;
