import React from 'react';
import { FlatList, Modal, Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SABI_EMOJIS } from '../../constants/emojis';
import styles from '../../styles/styles';

export default function EmojiPicker({
  visible,
  onClose,
  onSelectEmoji,
}) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <Pressable
        style={styles.emojiModalOverlay}
        onPress={onClose}
      >

        <Pressable
          style={styles.emojiPickerContainer}
          onPress={() => {}}
        >

          {/* HEADER */}

          <View style={styles.emojiPickerHeader}>

            <Text style={styles.emojiPickerTitle}>
              Emojis
            </Text>

            <Pressable
              style={styles.emojiCloseButton}
              onPress={onClose}
            >
              <Ionicons
                name="close"
                size={26}
                color="#68137B"
              />
            </Pressable>

          </View>


          {/* CATEGORY ICONS */}

          <View style={styles.emojiCategories}>

            <Text style={styles.emojiCategoryIcon}>
              😊
            </Text>

            <Text style={styles.emojiCategoryIcon}>
              👍
            </Text>

            <Text style={styles.emojiCategoryIcon}>
              ❤️
            </Text>

            <Text style={styles.emojiCategoryIcon}>
              🎉
            </Text>

            <Text style={styles.emojiCategoryIcon}>
              🍕
            </Text>

            <Text style={styles.emojiCategoryIcon}>
              ⚽
            </Text>

          </View>


          {/* EMOJIS */}

          <FlatList
            data={SABI_EMOJIS}

            keyExtractor={(item, index) =>
              `${item}-${index}`
            }

            numColumns={7}

            showsVerticalScrollIndicator={false}

            contentContainerStyle={
              styles.emojiGrid
            }

            renderItem={({ item }) => (
              <Pressable
                style={styles.emojiButton}
                onPress={() =>
                  onSelectEmoji(item)
                }
              >
                <Text style={styles.emojiCharacter}>
                  {item}
                </Text>
              </Pressable>
            )}
          />

        </Pressable>

      </Pressable>
    </Modal>
  );
}

/* =====================================================
   SCREEN 10 - FULL CONVERSATION
===================================================== */
