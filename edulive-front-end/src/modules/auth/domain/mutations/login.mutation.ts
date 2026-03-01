import { gql } from 'graphql-request'

export const LOGIN = gql`
  mutation Login($identifier: String!, $password: String!) {
    login(userCredentials: { identifier: $identifier, password: $password }) {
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
