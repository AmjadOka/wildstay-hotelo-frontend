export const LOGIN_MUTATION = /* GraphQL */ `
  mutation Login($input: SignInInput!) {
    login(input: $input) {
      status
      message
      accessToken
      refreshToken
      data {
        id
        fullName
        email
        role
        avatar
        active
      }
    }
  }
`;

export const SIGN_UP_MUTATION = /* GraphQL */ `
  mutation SignUp($input: SignUpInput!) {
    signUp(input: $input) {
      status
      message
      accessToken
      refreshToken
      data {
        id
        fullName
        email
        role
      }
    }
  }
`;

export const LOGOUT_MUTATION = /* GraphQL */ `
  mutation Logout($userId: String!) {
    logout(userId: $userId) {
      status
      message
    }
  }
`;

export const REFRESH_TOKEN_MUTATION = /* GraphQL */ `
  mutation RefreshToken($refreshToken: String!) {
    refreshToken(refreshToken: $refreshToken) {
      status
      message
      accessToken
      refreshToken
    }
  }
`;

export const FIND_ME_QUERY = /* GraphQL */ `
  query FindMe {
    findMe {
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

export const RESET_PASSWORD_MUTATION = /* GraphQL */ `
  mutation ResetPassword($input: ResetPasswordInput!) {
    resetPassword(input: $input) {
      status
      message
    }
  }
`;

export const VERIFY_CODE_MUTATION = /* GraphQL */ `
  mutation VerifyCode($input: VerifyCodeInput!) {
    verifyCode(input: $input) {
      status
      message
    }
  }
`;

export const CHANGE_PASSWORD_MUTATION = /* GraphQL */ `
  mutation ChangePassword($input: ChangePasswordInput!) {
    changePassword(input: $input) {
      status
      message
    }
  }
`;
