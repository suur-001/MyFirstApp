import React from 'react';
import { Alert, Image, Pressable, SafeAreaView, ScrollView, StatusBar, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { getGroupContactImage } from '../../utils/contactImages';
import styles from '../../styles/styles';

export default function NewGroupDetailsScreen({
  participants,
  setParticipants,
  groupName,
  setGroupName,
  groupImage,
  setGroupImage,
  onBack,
  onAddMore,
  onCreateGroup,
}) {


  async function chooseGroupPhoto() {
    try {
      const permission =
        await ImagePicker
          .requestMediaLibraryPermissionsAsync();

      if (
        !permission.granted
      ) {
        Alert.alert(
          'Photos permission',
          'Please allow SABI to access your photos.'
        );

        return;
      }


      const result =
        await ImagePicker
          .launchImageLibraryAsync({
            mediaTypes: [
              'images',
            ],

            allowsEditing:
              true,

            aspect: [
              1,
              1,
            ],

            quality:
              0.85,
          });


      if (
        result.canceled
      ) {
        return;
      }


      setGroupImage(
        result.assets[0]
          .uri
      );

    } catch (error) {
      console.log(
        'Group image error:',
        error
      );
    }
  }


  function removeParticipant(
    id
  ) {
    setParticipants(
      (previous) =>
        previous.filter(
          (person) =>
            person.id !== id
        )
    );
  }


  function createGroup() {
    const cleanName =
      groupName.trim();


    if (!cleanName) {
      Alert.alert(
        'Group name',
        'Enter a name for your group.'
      );

      return;
    }


    if (
      participants.length <
      1
    ) {
      Alert.alert(
        'Participants',
        'Your group needs at least one participant.'
      );

      return;
    }


    onCreateGroup();
  }


  return (
    <SafeAreaView
      style={
        styles.groupDetailsScreen
      }
    >

      <StatusBar
        barStyle="dark-content"
        backgroundColor="#FFFFFF"
      />


      {/* HEADER */}

      <View
        style={
          styles.groupDetailsHeader
        }
      >

        <Pressable
          onPress={
            onBack
          }
        >
          <Ionicons
            name="arrow-back"
            size={30}
            color="#68137B"
          />
        </Pressable>


        <Text
          style={
            styles.groupDetailsTitle
          }
        >
          New Group
        </Text>


        <Ionicons
          name="ellipsis-vertical"
          size={27}
          color="#68137B"
        />

      </View>


      <ScrollView
        showsVerticalScrollIndicator={
          false
        }
        contentContainerStyle={
          styles.groupDetailsScroll
        }
      >

        {/* GROUP PROFILE */}

        <View
          style={
            styles.groupDetailsCard
          }
        >

          <Pressable
            style={
              styles.groupPhotoButton
            }
            onPress={
              chooseGroupPhoto
            }
          >

            {groupImage ? (

              <Image
                source={{
                  uri:
                    groupImage,
                }}
                style={
                  styles.groupChosenPhoto
                }
              />

            ) : (

              <Ionicons
                name="camera-outline"
                size={46}
                color="#8A7A8B"
              />

            )}

            {!groupImage && (
              <Ionicons
                name="add"
                size={23}
                color="#8A7A8B"
                style={
                  styles.groupCameraPlus
                }
              />
            )}

          </Pressable>


          <TextInput
            value={
              groupName
            }
            onChangeText={
              setGroupName
            }
            placeholder=
              "Enter group name..."
            placeholderTextColor=
              "#8C808F"
            style={
              styles.groupNameInput
            }
          />

        </View>


        {/* PARTICIPANT COUNT */}

        <Text
          style={
            styles.groupParticipantCount
          }
        >
          PARTICIPANTS:{' '}
          {participants.length}
        </Text>


        {/* PARTICIPANTS */}

        <View
          style={
            styles.groupParticipantsCard
          }
        >

          {participants.map(
            (
              person,
              index
            ) => (
              <View
                key={
                  person.id
                }
                style={[
                  styles.groupDetailsParticipantRow,

                  index <
                    participants.length -
                      1 &&
                    styles.groupDetailsParticipantBorder,
                ]}
              >

                <Image
                  source={
                    getGroupContactImage(
                      person
                    )
                  }
                  style={
                    styles.groupDetailsParticipantImage
                  }
                />


                <Text
                  style={
                    styles.groupDetailsParticipantName
                  }
                >
                  {person.name}
                </Text>


                <Pressable
                  onPress={() =>
                    removeParticipant(
                      person.id
                    )
                  }
                >
                  <Ionicons
                    name="close"
                    size={26}
                    color="#8B7E8D"
                  />
                </Pressable>

              </View>
            )
          )}


          {/* ADD MORE */}

          <Pressable
            style={
              styles.addMoreParticipantsRow
            }
            onPress={
              onAddMore
            }
          >

            <View
              style={
                styles.addMoreParticipantsIcon
              }
            >
              <Ionicons
                name="person-add-outline"
                size={29}
                color="#68137B"
              />
            </View>

            <Text
              style={
                styles.addMoreParticipantsText
              }
            >
              Add more participants
            </Text>

          </Pressable>

        </View>


        {/* CREATE */}

        <Pressable
          style={
            styles.createGroupButton
          }
          onPress={
            createGroup
          }
        >

          <Text
            style={
              styles.createGroupButtonText
            }
          >
            Create Group
          </Text>

        </Pressable>

      </ScrollView>

    </SafeAreaView>
  );
}
/* =====================================================
   GROUP STEP 3 - CREATED SUCCESSFULLY
===================================================== */
