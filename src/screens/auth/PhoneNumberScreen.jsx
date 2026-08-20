import React, { useState } from 'react';
import { Alert, FlatList, ImageBackground, KeyboardAvoidingView, Platform, Modal, Pressable, StatusBar, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COUNTRIES } from '../../constants/countries';
import styles from '../../styles/styles';

export default function PhoneNumberScreen({
  onBack,
  onContinue,
}) {
  const [phoneNumber, setPhoneNumber] =
    useState('');

  const [
    selectedCountry,
    setSelectedCountry,
  ] = useState(COUNTRIES[0]);

  const [
    countryModalVisible,
    setCountryModalVisible,
  ] = useState(false);

  const [
    countrySearch,
    setCountrySearch,
  ] = useState('');


  const filteredCountries =
    COUNTRIES.filter(
      (country) => {
        const query =
          countrySearch
            .trim()
            .toLowerCase();

        if (!query) {
          return true;
        }

        return (
          country.name
            .toLowerCase()
            .includes(query) ||

          country.dialCode.includes(
            query
          )
        );
      }
    );


  function chooseCountry(country) {
    setSelectedCountry(country);

    setCountryModalVisible(false);

    setCountrySearch('');
  }


  function handleContinue() {
    const cleanNumber =
      phoneNumber.replace(
        /\D/g,
        ''
      );

    if (
      cleanNumber.length < 6
    ) {
      Alert.alert(
        'Phone number',
        'Please enter a valid phone number.'
      );

      return;
    }

    /*
      Example:

      Nigeria:
      08012345678
          ↓
      +2348012345678

      Ghana:
      0241234567
          ↓
      +233241234567
    */

    const internationalNumber =
      cleanNumber.replace(
        /^0/,
        ''
      );

    const completePhoneNumber =
      `${selectedCountry.dialCode}${internationalNumber}`;

    console.log(
      'Selected country:',
      selectedCountry.name
    );

    console.log(
      'Complete number:',
      completePhoneNumber
    );

    onContinue(
      completePhoneNumber
    );
  }


  return (
    <KeyboardAvoidingView
      style={styles.phoneKeyboardContainer}
      behavior={
        Platform.OS === 'ios'
          ? 'padding'
          : undefined
      }
    >

      <ImageBackground
        source={require(
          '../../assets/phone-background.png'
        )}
        style={styles.phoneBackground}
        resizeMode="cover"
      >

        <StatusBar
          barStyle="dark-content"
          backgroundColor="transparent"
          translucent
        />


        {/* BACK */}

        <Pressable
          style={styles.phoneBackButton}
          onPress={onBack}
        >
          <Text
            style={styles.phoneBackText}
          >
            ←
          </Text>
        </Pressable>


        <View
          style={styles.phoneContent}
        >

          {/* TITLE */}

          <Text
            style={styles.phoneTitle}
          >
            All in one platform{'\n'}
            wey{' '}

            <Text
              style={styles.phoneTitleHighlight}
            >
              SABI
            </Text>

            {' '}everything
          </Text>


          {/* DESCRIPTION */}

          <Text
            style={styles.phoneDescription}
          >
            Post on socials, make payment and
            start conversations with only people
            wey you sabi.
          </Text>


          {/* PHONE INPUT */}

          <View
            style={styles.phoneInputRow}
          >

            {/* COUNTRY SELECTOR */}

            <Pressable
              style={styles.countrySelector}
              onPress={() =>
                setCountryModalVisible(
                  true
                )
              }
            >

              <Text
                style={styles.countryFlag}
              >
                {
                  selectedCountry.flag
                }
              </Text>

              <Text
                style={styles.countryCode}
              >
                {
                  selectedCountry.dialCode
                }
              </Text>

              <Ionicons
                name="chevron-down"
                size={18}
                color="#68137B"
              />

            </Pressable>


            {/* NUMBER */}

            <TextInput
              value={phoneNumber}

              onChangeText={
                setPhoneNumber
              }

              placeholder="Phone number"

              placeholderTextColor="#999399"

              keyboardType="phone-pad"

              style={styles.phoneInput}
            />

          </View>


          {/* CONTINUE */}

          <Pressable
            style={({ pressed }) => [
              styles.phoneContinueButton,

              pressed && {
                opacity: 0.8,
              },
            ]}
            onPress={handleContinue}
          >

            <Text
              style={
                styles.phoneContinueText
              }
            >
              Continue
            </Text>

          </Pressable>

        </View>


        {/* ============================================
            COUNTRY SELECTOR
        ============================================ */}

        <Modal
          visible={
            countryModalVisible
          }

          transparent

          animationType="slide"

          onRequestClose={() =>
            setCountryModalVisible(
              false
            )
          }
        >

          <Pressable
            style={
              styles.countryModalOverlay
            }
            onPress={() =>
              setCountryModalVisible(
                false
              )
            }
          >

            <Pressable
              style={
                styles.countryModalContainer
              }
              onPress={() => {}}
            >

              {/* HANDLE */}

              <View
                style={
                  styles.countryModalHandle
                }
              />


              {/* HEADER */}

              <View
                style={
                  styles.countryModalHeader
                }
              >

                <Text
                  style={
                    styles.countryModalTitle
                  }
                >
                  Select country
                </Text>


                <Pressable
                  onPress={() =>
                    setCountryModalVisible(
                      false
                    )
                  }
                >

                  <Ionicons
                    name="close"
                    size={27}
                    color="#68137B"
                  />

                </Pressable>

              </View>


              {/* SEARCH */}

              <View
                style={
                  styles.countrySearchBox
                }
              >

                <Ionicons
                  name="search-outline"
                  size={22}
                  color="#A39DA5"
                />


                <TextInput
                  value={
                    countrySearch
                  }

                  onChangeText={
                    setCountrySearch
                  }

                  placeholder=
                    "Search country or code"

                  placeholderTextColor=
                    "#A39DA5"

                  style={
                    styles.countrySearchInput
                  }
                />

              </View>


              {/* COUNTRY LIST */}

              <FlatList
                data={
                  filteredCountries
                }

                keyExtractor={(
                  item
                ) =>
                  item.id
                }

                showsVerticalScrollIndicator={
                  false
                }

                contentContainerStyle={
                  styles.countryList
                }

                renderItem={({
                  item,
                }) => {

                  const selected =
                    item.id ===
                    selectedCountry.id;

                  return (
                    <Pressable
                      style={
                        styles.countryRow
                      }
                      onPress={() =>
                        chooseCountry(
                          item
                        )
                      }
                    >

                      <Text
                        style={
                          styles.countryRowFlag
                        }
                      >
                        {item.flag}
                      </Text>


                      <Text
                        style={
                          styles.countryRowName
                        }
                      >
                        {item.name}
                      </Text>


                      <Text
                        style={
                          styles.countryRowCode
                        }
                      >
                        {
                          item.dialCode
                        }
                      </Text>


                      {selected && (
                        <Ionicons
                          name="checkmark-circle"
                          size={24}
                          color="#68137B"
                        />
                      )}

                    </Pressable>
                  );
                }}
              />

            </Pressable>

          </Pressable>

        </Modal>

      </ImageBackground>

    </KeyboardAvoidingView>
  );
}
/* ---------------- Verification SCREEN ---------------- */
