import React, { useRef, useState } from 'react';
import { Alert, Image, Modal, Linking, Pressable, SafeAreaView, SectionList, Share, StatusBar, Text, TextInput, View } from 'react-native';
import { mockContacts } from '../../data/mockContacts';
import { mockInvites } from '../../data/mockInvites';
import styles from '../../styles/styles';

export default function FindPeopleScreen({
  onSelectContact,
  onNewGroup,
  onNewContact,
}) {
  const [search, setSearch] = useState('');

  const [
    selectedContact,
    setSelectedContact,
  ] = useState(null);

  const sectionListRef = useRef(null);

  const alphabet =
    'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');


  /* ========================================
     SEARCH CONTACTS
  ======================================== */

  const filteredContacts =
    mockContacts.filter((contact) => {
      const query =
        search.trim().toLowerCase();

      if (!query) {
        return true;
      }

      return (
        contact.name
          .toLowerCase()
          .includes(query) ||

        contact.username
          .toLowerCase()
          .includes(query) ||

        contact.phone.includes(query)
      );
    });


  /* ========================================
     GROUP CONTACTS BY FIRST LETTER
  ======================================== */

  const groupedContacts =
    filteredContacts.reduce(
      (groups, contact) => {
        const letter = contact.name
          .charAt(0)
          .toUpperCase();

        if (!groups[letter]) {
          groups[letter] = [];
        }

        groups[letter].push(contact);

        return groups;
      },
      {}
    );


  /* ========================================
     CREATE SECTION LIST DATA
  ======================================== */

  const contactSections =
    Object.keys(groupedContacts)
      .sort()
      .map((letter) => ({
        title: letter,
        data: groupedContacts[letter],
      }));


  /* ========================================
     PROFILE PICTURE SOURCE
  ======================================== */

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


  /* ========================================
     OPEN PERSON ACTIONS
  ======================================== */

  function openContactActions(contact) {
    setSelectedContact(contact);
  }


  function closeContactActions() {
    setSelectedContact(null);
  }


  /* ========================================
     MESSAGE PERSON
  ======================================== */

  function handleMessage() {
    if (!selectedContact) {
      return;
    }

    const contact = selectedContact;

    closeContactActions();

    onSelectContact(contact);
  }


  /* ========================================
     CALL PERSON
  ======================================== */

  async function handleCall() {
    if (!selectedContact) {
      return;
    }

    const phone =
      selectedContact.phone;

    closeContactActions();

    try {
      const phoneUrl =
        `tel:${phone}`;

      const supported =
        await Linking.canOpenURL(
          phoneUrl
        );

      if (!supported) {
        Alert.alert(
          'Unable to call',
          'Phone calling is not available on this device.'
        );

        return;
      }

      await Linking.openURL(
        phoneUrl
      );

    } catch (error) {
      console.log(
        'Call error:',
        error
      );

      Alert.alert(
        'Unable to call',
        'Something went wrong while opening the phone dialer.'
      );
    }
  }


  /* ========================================
     VIEW PROFILE
  ======================================== */

  function handleViewProfile() {
    if (!selectedContact) {
      return;
    }

    const contact = selectedContact;

    closeContactActions();

    Alert.alert(
      contact.name,
      `${contact.username}\n${contact.phone}\n\nThe full SABI profile screen will open here.`
    );
  }


  /* ========================================
     ALPHABET NAVIGATION
  ======================================== */

  function handleAlphabetPress(letter) {
    const sectionIndex =
      contactSections.findIndex(
        (section) =>
          section.title === letter
      );

    if (sectionIndex === -1) {
      Alert.alert(
        letter,
        `No contact currently starts with ${letter}.`
      );

      return;
    }

    sectionListRef.current
      ?.scrollToLocation({
        sectionIndex,
        itemIndex: 0,
        animated: true,
        viewPosition: 0,
      });
  }


  /* ========================================
     INVITE PERSON
  ======================================== */

  async function invitePerson(person) {
    try {
      await Share.share({
        message:
          `Hi ${person.name}, join me on SABI so we can chat.`,
      });

    } catch (error) {
      console.log(
        'Invite error:',
        error
      );
    }
  }


  /* ========================================
     CONTACT ROW
  ======================================== */

  function renderContact({
    item,
  }) {
    return (
      <View
        style={
          styles.findContactRow
        }
      >

        {/* PROFILE PICTURE */}

        <Pressable
          style={
            styles.findContactAvatarWrapper
          }
          onPress={() =>
            openContactActions(item)
          }
        >

          <Image
            source={
              getProfileImage(item)
            }
            style={
              styles.findContactAvatarImage
            }
          />


          {/* ONLINE INDICATOR */}

          {item.online && (
            <View
              style={
                styles.findOnlineIndicator
              }
            />
          )}

        </Pressable>


        {/* PERSON DETAILS */}

        <Pressable
          style={
            styles.findContactDetails
          }
          onPress={() =>
            onSelectContact(item)
          }
        >

          <Text
            style={
              styles.findContactName
            }
          >
            {item.name}
          </Text>


          <Text
            style={
              styles.findLastSeen
            }
          >
            {item.online
              ? 'Online'
              : item.lastSeen}
          </Text>

        </Pressable>

      </View>
    );
  }


  /* ========================================
     INVITE SECTION
  ======================================== */

  function renderInviteSection() {
    return (
      <View
        style={styles.inviteSection}
      >

        <Text
          style={
            styles.inviteSectionTitle
          }
        >
          Invite to{' '}

          <Text
            style={styles.inviteSabi}
          >
            SABI
          </Text>

        </Text>


        {mockInvites.map(
          (person) => (
            <View
              key={person.id}
              style={
                styles.invitePersonRow
              }
            >

              <View
                style={
                  styles.inviteAvatar
                }
              >

                <Text
                  style={
                    styles.inviteAvatarText
                  }
                >
                  {person.name
                    .charAt(0)
                    .toUpperCase()}
                </Text>

              </View>


              <Text
                style={
                  styles.invitePersonName
                }
              >
                {person.name}
              </Text>


              <Pressable
                onPress={() =>
                  invitePerson(person)
                }
              >

                <Text
                  style={
                    styles.inviteButtonText
                  }
                >
                  Invite
                </Text>

              </Pressable>

            </View>
          )
        )}

        <View
          style={{
            height: 80,
          }}
        />

      </View>
    );
  }


  /* ========================================
     SCREEN
  ======================================== */

  return (
    <SafeAreaView
      style={
        styles.findPeopleScreen
      }
    >

      <StatusBar
        barStyle="dark-content"
        backgroundColor="#FFFFFF"
      />


      {/* ====================================
          SEARCH BAR
      ==================================== */}

      <View
        style={
          styles.findSearchContainer
        }
      >

        <Text
          style={
            styles.findSearchIcon
          }
        >
          ⌕
        </Text>


        <TextInput
          value={search}

          onChangeText={setSearch}

          placeholder=
            "Name, number, @username"

          placeholderTextColor=
            "#A3A9B7"

          autoCapitalize="none"

          style={
            styles.findSearchInput
          }
        />

      </View>


      {/* ====================================
          CONTACT LIST
      ==================================== */}

      <SectionList

        ref={
          sectionListRef
        }

        sections={
          contactSections
        }

        keyExtractor={
          (item) =>
            item.id
        }

        renderItem={
          renderContact
        }

        stickySectionHeadersEnabled={
          false
        }

        showsVerticalScrollIndicator={
          false
        }

        contentContainerStyle={
          styles.findPeopleScroll
        }


        /* ================================
           NEW GROUP + NEW CONTACT
        ================================= */

        ListHeaderComponent={
          <View>


            {/* NEW GROUP */}

            <Pressable
              style={
                styles.findActionRow
              }

              onPress={
                onNewGroup
              }
            >

              <View
                style={
                  styles.findActionIcon
                }
              >

                <Text
                  style={
                    styles.findActionIconText
                  }
                >
                  ♙
                </Text>

              </View>


              <View
                style={
                  styles.findActionContent
                }
              >

                <Text
                  style={
                    styles.findActionText
                  }
                >
                  New group
                </Text>

              </View>

            </Pressable>


            {/* NEW CONTACT */}

            <Pressable
              style={
                styles.findActionRow
              }

              onPress={
                onNewContact
              }
            >

              <View
                style={
                  styles.findActionIcon
                }
              >

                <Text
                  style={
                    styles.findActionIconText
                  }
                >
                  ♙+
                </Text>

              </View>


              <View
                style={
                  styles.findActionContent
                }
              >

                <Text
                  style={
                    styles.findActionText
                  }
                >
                  New contact
                </Text>

              </View>

            </Pressable>

          </View>
        }


        /* ================================
           LETTER SECTION
        ================================= */

        renderSectionHeader={({
          section,
        }) => (

          <Text
            style={
              styles.contactLetter
            }
          >
            {section.title}
          </Text>

        )}


        /* ================================
           INVITE SECTION
        ================================= */

        ListFooterComponent={
          renderInviteSection
        }

      />


      {/* ====================================
          ALPHABET ON RIGHT
      ==================================== */}

      <View
        style={
          styles.alphabetBar
        }
      >

        {alphabet.map(
          (letter) => {

            const hasContact =
              contactSections.some(
                (section) =>
                  section.title ===
                  letter
              );

            return (
              <Pressable
                key={letter}

                onPress={() =>
                  handleAlphabetPress(
                    letter
                  )
                }

                hitSlop={5}
              >

                <Text
                  style={[
                    styles.alphabetLetter,

                    !hasContact &&
                      styles
                        .inactiveAlphabetLetter,
                  ]}
                >
                  {letter}
                </Text>

              </Pressable>
            );
          }
        )}

      </View>


      {/* ====================================
          PERSON ACTION MODAL
      ==================================== */}

      <Modal
        visible={
          selectedContact !== null
        }

        transparent

        animationType="fade"

        onRequestClose={
          closeContactActions
        }
      >

        <Pressable
          style={
            styles.contactModalOverlay
          }

          onPress={
            closeContactActions
          }
        >

          <Pressable
            style={
              styles.contactActionSheet
            }

            onPress={() => {}}
          >

            {selectedContact && (
              <>

                {/* PROFILE PICTURE */}

                <Image
                  source={
                    getProfileImage(
                      selectedContact
                    )
                  }

                  style={
                    styles.contactModalImage
                  }
                />


                {/* NAME */}

                <Text
                  style={
                    styles.contactModalName
                  }
                >
                  {
                    selectedContact.name
                  }
                </Text>


                {/* USERNAME */}

                <Text
                  style={
                    styles.contactModalUsername
                  }
                >
                  {
                    selectedContact.username
                  }
                </Text>


                {/* ONLINE STATUS */}

                <Text
                  style={
                    styles.contactModalStatus
                  }
                >
                  {
                    selectedContact.online
                      ? 'Online'
                      : selectedContact.lastSeen
                  }
                </Text>


                {/* ACTION BUTTONS */}

                <View
                  style={
                    styles.contactActionsRow
                  }
                >


                  {/* MESSAGE */}

                  <Pressable
                    style={
                      styles.contactActionButton
                    }

                    onPress={
                      handleMessage
                    }
                  >

                    <View
                      style={
                        styles.contactActionCircle
                      }
                    >

                      <Text
                        style={
                          styles.contactActionIcon
                        }
                      >
                        ✉
                      </Text>

                    </View>


                    <Text
                      style={
                        styles.contactActionText
                      }
                    >
                      Message
                    </Text>

                  </Pressable>


                  {/* CALL */}

                  <Pressable
                    style={
                      styles.contactActionButton
                    }

                    onPress={
                      handleCall
                    }
                  >

                    <View
                      style={
                        styles.contactActionCircle
                      }
                    >

                      <Text
                        style={
                          styles.contactActionIcon
                        }
                      >
                        ☎
                      </Text>

                    </View>


                    <Text
                      style={
                        styles.contactActionText
                      }
                    >
                      Call
                    </Text>

                  </Pressable>


                  {/* PROFILE */}

                  <Pressable
                    style={
                      styles.contactActionButton
                    }

                    onPress={
                      handleViewProfile
                    }
                  >

                    <View
                      style={
                        styles.contactActionCircle
                      }
                    >

                      <Text
                        style={
                          styles.contactActionIcon
                        }
                      >
                        ♙
                      </Text>

                    </View>


                    <Text
                      style={
                        styles.contactActionText
                      }
                    >
                      Profile
                    </Text>

                  </Pressable>

                </View>

              </>
            )}

          </Pressable>

        </Pressable>

      </Modal>

    </SafeAreaView>
  );
}
