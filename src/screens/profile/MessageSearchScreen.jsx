import React, { useState } from 'react';
import { FlatList, Image, ImageBackground, Pressable, SafeAreaView, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { getPersonImage } from '../../utils/contactImages';
import styles from '../../styles/styles';

export default function MessageSearchScreen({
  contact,
  messages,
  onBack,
  onOpenMessage,
}) {
  const [query, setQuery] =
    useState('');


  const results =
    query.trim()
      ? messages.filter(
          (item) =>
            item.type ===
              'text' &&
            item.text
              ?.toLowerCase()
              .includes(
                query
                  .trim()
                  .toLowerCase()
              )
        )
      : [];


  function highlightedText(
    text
  ) {
    if (!query.trim()) {
      return text;
    }

    const lowerText =
      text.toLowerCase();

    const lowerQuery =
      query
        .trim()
        .toLowerCase();

    const index =
      lowerText.indexOf(
        lowerQuery
      );


    if (index === -1) {
      return text;
    }


    return (
      <Text>
        {text.slice(
          0,
          index
        )}

        <Text
          style={
            styles.searchHighlight
          }
        >
          {text.slice(
            index,
            index +
              query.trim()
                .length
          )}
        </Text>

        {text.slice(
          index +
            query.trim()
              .length
        )}
      </Text>
    );
  }


  return (
    <SafeAreaView
      style={
        styles.messageSearchScreen
      }
    >
      <View
        style={
          styles.searchHeader
        }
      >
        <Pressable
          onPress={onBack}
        >
          <Ionicons
            name="arrow-back"
            size={30}
            color="#3E3940"
          />
        </Pressable>


        <View
          style={
            styles.messageSearchBox
          }
        >
          <TextInput
            value={query}
            onChangeText={
              setQuery
            }
            placeholder="Search"
            autoFocus
            style={
              styles.messageSearchInput
            }
          />

          {!!query && (
            <Pressable
              onPress={() =>
                setQuery('')
              }
            >
              <Ionicons
                name="close"
                size={27}
                color="#625A64"
              />
            </Pressable>
          )}
        </View>
      </View>


      <Text
        style={
          styles.searchResultCount
        }
      >
        {results.length}{' '}
        results for "
        <Text
          style={{
            color:
              '#68137B',
            fontWeight:
              '800',
          }}
        >
          {query}
        </Text>
        "
      </Text>


      <ImageBackground
        source={require(
          '../../assets/chat-background.png'
        )}
        style={{
          flex: 1,
        }}
      >
        <FlatList
          data={results}
          keyExtractor={(
            item
          ) => item.id}
          contentContainerStyle={
            styles.searchResultsList
          }
          renderItem={({
            item,
          }) => (
            <Pressable
              style={
                styles.searchResultCard
              }
              onPress={() =>
                onOpenMessage(
                  item
                )
              }
            >
              <Image
                source={
                  item.sender ===
                  'me'
                    ? require(
                        '../../assets/default-profile.png'
                      )
                    : getPersonImage(
                        contact
                      )
                }
                style={
                  styles.searchResultAvatar
                }
              />

              <View
                style={{
                  flex: 1,
                }}
              >
                <View
                  style={
                    styles.searchResultTop
                  }
                >
                  <Text
                    style={
                      styles.searchResultSender
                    }
                  >
                    {item.sender ===
                    'me'
                      ? 'You'
                      : contact.name}
                  </Text>

                  <Text
                    style={
                      styles.searchResultDate
                    }
                  >
                    {item.time}
                  </Text>
                </View>

                <Text
                  style={
                    styles.searchResultMessage
                  }
                >
                  {highlightedText(
                    item.text
                  )}
                </Text>
              </View>
            </Pressable>
          )}
        />
      </ImageBackground>
    </SafeAreaView>
  );
}
/* ----------------CONVERSATIONMEDIA SCREEN  ---------------- */
