import { gql } from 'graphql-request'

export const SIGNUP = gql`
  mutation Signup(
    $firstName: String!
    $lastName: String!
    $email: String!
    $phoneNumber: String!
    $password: String!
    $avatar: Upload
  ) {
    register(
      userData: {
        firstName: $firstName
        lastName: $lastName
        email: $email
        phoneNumber: $phoneNumber
        password: $password
        avatar: $avatar
      }
    ) {
      accessToken
      refreshToken
      user {
        id
        firstName
        lastName
        email
        phoneNumber
        role
        avatar
        description
        emailVerified
        phoneVerified
        twoFaEnabled
      }
    }
  }
`
