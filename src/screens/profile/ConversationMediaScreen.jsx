import React, { useState } from 'react';
import { FlatList, Image, Pressable, SafeAreaView, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { formatBytes } from '../../utils/formatters';
import styles from '../../styles/styles';

export default function ConversationMediaScreen({
  messages,
  initialTab = 'media',
  onBack,
}) {
  const [tab, setTab] =
    useState(initialTab);


  const mediaItems =
    messages.flatMap(
      (message) => {
        if (
          message.type !==
          'images'
        ) {
          return [];
        }

        return message.images.map(
          (
            uri,
            index
          ) => ({
            id:
              `${message.id}-${index}`,
            uri,
          })
        );
      }
    );


  const linkRegex =
    /(https?:\/\/[^\s]+)/gi;


  const links =
    messages.flatMap(
      (message) => {
        if (
          message.type !==
          'text'
        ) {
          return [];
        }

        const matches =
          message.text?.match(
            linkRegex
          ) || [];

        return matches.map(
          (
            url,
            index
          ) => ({
            id:
              `${message.id}-link-${index}`,
            url,
          })
        );
      }
    );


  const docs =
    messages.filter(
      (message) =>
        message.type ===
        'file'
    );


  return (
    <SafeAreaView
      style={
        styles.mediaScreen
      }
    >
      <View
        style={
          styles.mediaHeader
        }
      >
        <Pressable
          onPress={onBack}
        >
          <Ionicons
            name="arrow-back"
            size={30}
            color="#68137B"
          />
        </Pressable>

        <Text
          style={
            styles.mediaHeaderTitle
          }
        >
          {tab === 'media'
            ? 'Media'
            : tab ===
                'links'
              ? 'Links'
              : 'Docs'}
        </Text>

        <View
          style={{
            width: 30,
          }}
        />
      </View>


      <View
        style={
          styles.mediaTabs
        }
      >
        {[
          'media',
          'links',
          'docs',
        ].map(
          (item) => (
            <Pressable
              key={item}
              style={[
                styles.mediaTab,

                tab ===
                  item &&
                  styles.mediaTabActive,
              ]}
              onPress={() =>
                setTab(
                  item
                )
              }
            >
              <Text
                style={[
                  styles.mediaTabText,

                  tab ===
                    item &&
                    styles.mediaTabTextActive,
                ]}
              >
                {item
                  .charAt(0)
                  .toUpperCase() +
                  item.slice(1)}
              </Text>
            </Pressable>
          )
        )}
      </View>


      {tab === 'media' && (
        <FlatList
          data={mediaItems}
          numColumns={3}
          keyExtractor={(
            item
          ) => item.id}
          contentContainerStyle={{
            paddingHorizontal:
              40,
          }}
          renderItem={({
            item,
          }) => (
            <Image
              source={{
                uri: item.uri,
              }}
              style={
                styles.mediaGridImage
              }
            />
          )}
        />
      )}


      {tab === 'links' && (
        <FlatList
          data={links}
          keyExtractor={(
            item
          ) => item.id}
          contentContainerStyle={
            styles.linkList
          }
          renderItem={({
            item,
          }) => (
            <View
              style={
                styles.linkCard
              }
            >
              <View
                style={
                  styles.linkPreview
                }
              >
                <Ionicons
                  name="globe-outline"
                  size={30}
                  color="#B3A5B5"
                />
              </View>

              <View>
                <Text
                  numberOfLines={1}
                  style={
                    styles.linkTitle
                  }
                >
                  {item.url}
                </Text>

                <Text
                  style={
                    styles.linkDomain
                  }
                >
                  Shared link
                </Text>
              </View>
            </View>
          )}
          ListEmptyComponent={
            <Text
              style={
                styles.emptyDataText
              }
            >
              No links shared yet.
            </Text>
          }
        />
      )}


      {tab === 'docs' && (
        <FlatList
          data={docs}
          keyExtractor={(
            item
          ) => item.id}
          contentContainerStyle={
            styles.docsList
          }
          renderItem={({
            item,
          }) => (
            <View
              style={
                styles.docRow
              }
            >
              <View
                style={
                  styles.docIconBox
                }
              >
                <Ionicons
                  name="document-text"
                  size={28}
                  color="#68137B"
                />
              </View>

              <View
                style={{
                  flex: 1,
                }}
              >
                <Text
                  style={
                    styles.docName
                  }
                >
                  {item.file
                    ?.name ||
                    'Document'}
                </Text>

                <Text
                  style={
                    styles.docMeta
                  }
                >
                  {formatBytes(
                    item.file
                      ?.size
                  )}
                </Text>
              </View>

              <Ionicons
                name="download-outline"
                size={27}
                color="#625A64"
              />
            </View>
          )}
          ListEmptyComponent={
            <Text
              style={
                styles.emptyDataText
              }
            >
              No documents shared yet.
            </Text>
          }
        />
      )}
    </SafeAreaView>
  );
}
/* ---------------- STARREDMESSAGES SCREEN ---------------- */
