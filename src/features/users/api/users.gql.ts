// ─── GQL Documents ────────────────────────────────────────────────────────────

export const FIND_ALL_USERS_QUERY = /* GraphQL */ `
  query FindAllUsers($query: UserQueryInput) {
    findAllUsers(query: $query) {
      data {
        id
        fullName
        email
        role
        gender
        avatar
        phoneNumber
        address
        active
      }
      meta { total page limit totalPages }
    }
  }
`;

export const GET_USER_QUERY = /* GraphQL */ `
  query GetUser($input: ID!) {
    getUser(input: $input) {
      id
      fullName
      email
      role
      gender
      avatar
      phoneNumber
      address
      active
    }
  }
`;

export const UPDATE_USER_MUTATION = /* GraphQL */ `
  mutation UpdateUser($id: ID!, $input: UpdateUserInput!) {
    updateUser(id: $id, input: $input) {
      id
      fullName
      email
      role
      gender
      avatar
      phoneNumber
      address
      active
    }
  }
`;

export const DELETE_USER_MUTATION = /* GraphQL */ `
  mutation DeleteUser($id: ID!) {
    deleteUser(id: $id)
  }
`;

export const UPLOAD_AVATAR_MUTATION = /* GraphQL */ `
  mutation UploadAvatar($file: Upload!) {
    uploadAvatar(file: $file) {
      url
      publicId
      folder
    }
  }
`;

export const DELETE_AVATAR_MUTATION = /* GraphQL */ `
  mutation DeleteAvatar {
    deleteAvatar
  }
`;
