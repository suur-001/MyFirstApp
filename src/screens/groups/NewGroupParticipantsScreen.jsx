import React, { useState } from 'react';
import { Alert, Image, Pressable, SafeAreaView, ScrollView, StatusBar, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { getGroupContactImage } from '../../utils/contactImages';
import styles from '../../styles/styles';

export default function NewGroupParticipantsScreen({
  contacts,
  selectedParticipants,
  setSelectedParticipants,
  onClose,
  onNext,
}) {
  const [search, setSearch] =
    useState('');


  const filteredContacts =
    contacts.filter(
      (contact) => {
        const query =
          search
            .trim()
            .toLowerCase();

        if (!query) {
          return true;
        }

        return (
          contact.name
            ?.toLowerCase()
            .includes(query) ||

          contact.username
            ?.toLowerCase()
            .includes(query) ||

          contact.phone
            ?.includes(query)
        );
      }
    );


  function isSelected(
    contact
  ) {
    return selectedParticipants.some(
      (person) =>
        person.id ===
        contact.id
    );
  }


  function toggleParticipant(
    contact
  ) {
    if (
      isSelected(contact)
    ) {
      setSelectedParticipants(
        (previous) =>
          previous.filter(
            (person) =>
              person.id !==
              contact.id
          )
      );

      return;
    }

    setSelectedParticipants(
      (previous) => [
        ...previous,
        contact,
      ]
    );
  }


  function handleNext() {
    if (
      selectedParticipants.length <
      1
    ) {
      Alert.alert(
        'Select participants',
        'Select at least one person for your group.'
      );

      return;
    }

    onNext();
  }


  return (
    <SafeAreaView
      style={
        styles.newGroupParticipantsScreen
      }
    >
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#FFFFFF"
      />


      {/* HEADER */}

      <View
        style={
          styles.newGroupParticipantsHeader
        }
      >
        <Pressable
          style={
            styles.newGroupClose
          }
          onPress={
            onClose
          }
        >
          <Ionicons
            name="close"
            size={34}
            color="#68137B"
          />
        </Pressable>


        <View
          style={
            styles.newGroupHeaderText
          }
        >
          <Text
            style={
              styles.newGroupParticipantsTitle
            }
          >
            New Group
          </Text>

          <Text
            style={
              styles.newGroupParticipantsSubtitle
            }
          >
            Add Participants
          </Text>
        </View>


        <Pressable
          onPress={
            handleNext
          }
        >
          <Text
            style={
              styles.newGroupNext
            }
          >
            Next
          </Text>
        </Pressable>
      </View>


      {/* SEARCH */}

      <View
        style={
          styles.newGroupSearch
        }
      >
        <Ionicons
          name="search-outline"
          size={28}
          color="#554C59"
        />

        <TextInput
          value={search}
          onChangeText={
            setSearch
          }
          placeholder=
            "Search for contacts"
          placeholderTextColor=
            "#665C69"
          style={
            styles.newGroupSearchInput
          }
        />
      </View>


      {/* SELECTED PEOPLE */}

      {selectedParticipants.length >
        0 && (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={
            false
          }
          contentContainerStyle={
            styles.selectedParticipantsRow
          }
        >
          {selectedParticipants.map(
            (person) => (
              <View
                key={
                  person.id
                }
                style={
                  styles.selectedParticipant
                }
              >
                <View
                  style={
                    styles.selectedParticipantImageWrapper
                  }
                >
                  <Image
                    source={
                      getGroupContactImage(
                        person
                      )
                    }
                    style={
                      styles.selectedParticipantImage
                    }
                  />

                  <Pressable
                    style={
                      styles.selectedParticipantRemove
                    }
                    onPress={() =>
                      toggleParticipant(
                        person
                      )
                    }
                  >
                    <Ionicons
                      name="close"
                      size={18}
                      color="#55505A"
                    />
                  </Pressable>
                </View>

                <Text
                  numberOfLines={1}
                  style={
                    styles.selectedParticipantName
                  }
                >
                  {person.name}
                </Text>
              </View>
            )
          )}
        </ScrollView>
      )}


      {/* CONTACT CARD */}

      <View
        style={
          styles.groupContactsCard
        }
      >
        <Text
          style={
            styles.groupContactsSectionTitle
          }
        >
          SUGGESTED
        </Text>


        {filteredContacts
          .slice(0, 1)
          .map(
            (contact) => {
              const selected =
                isSelected(
                  contact
                );

              return (
                <Pressable
                  key={
                    contact.id
                  }
                  style={
                    styles.groupContactRow
                  }
                  onPress={() =>
                    toggleParticipant(
                      contact
                    )
                  }
                >
                  <Image
                    source={
                      getGroupContactImage(
                        contact
                      )
                    }
                    style={
                      styles.groupContactAvatar
                    }
                  />

                  <View
                    style={
                      styles.groupContactInfo
                    }
                  >
                    <Text
                      style={
                        styles.groupContactName
                      }
                    >
                      {contact.name}
                    </Text>

                    <Text
                      style={
                        styles.groupContactStatus
                      }
                    >
                      {contact.status ||
                        'Active for deals'}
                    </Text>
                  </View>


                  <View
                    style={[
                      styles.groupSelectCircle,

                      selected &&
                        styles.groupSelectCircleActive,
                    ]}
                  >
                    {selected && (
                      <Ionicons
                        name="checkmark"
                        size={22}
                        color="#FFFFFF"
                      />
                    )}
                  </View>
                </Pressable>
              );
            }
          )}


        <Text
          style={
            styles.groupContactsSectionTitle
          }
        >
          CONTACTS
        </Text>


        {filteredContacts
          .slice(1)
          .map(
            (contact) => {
              const selected =
                isSelected(
                  contact
                );

              return (
                <Pressable
                  key={
                    contact.id
                  }
                  style={
                    styles.groupContactRow
                  }
                  onPress={() =>
                    toggleParticipant(
                      contact
                    )
                  }
                >
                  <Image
                    source={
                      getGroupContactImage(
                        contact
                      )
                    }
                    style={
                      styles.groupContactAvatar
                    }
                  />

                  <View
                    style={
                      styles.groupContactInfo
                    }
                  >
                    <Text
                      style={
                        styles.groupContactName
                      }
                    >
                      {contact.name}
                    </Text>

                    <Text
                      style={
                        styles.groupContactStatus
                      }
                    >
                      {contact.status ||
                        contact.lastSeen ||
                        'Available'}
                    </Text>
                  </View>


                  <View
                    style={[
                      styles.groupSelectCircle,

                      selected &&
                        styles.groupSelectCircleActive,
                    ]}
                  >
                    {selected && (
                      <Ionicons
                        name="checkmark"
                        size={22}
                        color="#FFFFFF"
                      />
                    )}
                  </View>
                </Pressable>
              );
            }
          )}
      </View>


      {/* NEXT ARROW */}

      <Pressable
        style={
          styles.groupFloatingNext
        }
        onPress={
          handleNext
        }
      >
        <Ionicons
          name="arrow-forward"
          size={31}
          color="#FFFFFF"
        />
      </Pressable>
    </SafeAreaView>
  );
}
/* =====================================================
   GROUP STEP 2 - GROUP DETAILS
===================================================== */
