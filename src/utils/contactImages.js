export function getContactImage(
  contact
) {
  if (
    contact?.profileImage
  ) {
    return {
      uri:
        contact.profileImage,
    };
  }

  if (contact?.image?.uri) {
    return {
      uri: contact.image.uri,
    };
  }

  return require(
    '../assets/default-profile.png'
  );
}

export function getGroupContactImage(contact) {
  if (contact?.profileImage) {
    return {
      uri: contact.profileImage,
    };
  }

  return require(
    '../assets/default-profile.png'
  );
}
/* =====================================================
   GROUP STEP 1 - ADD PARTICIPANTS
===================================================== */

export function getPersonImage(person) {
  if (person?.profileImage) {
    return {
      uri: person.profileImage,
    };
  }

  if (person?.image?.uri) {
    return {
      uri: person.image.uri,
    };
  }

  return require(
    '../assets/default-profile.png'
  );
}
