import { gql } from 'graphql-request'

export const USER_DATA = gql`
  query UserData {
    userData {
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
      isTeacher
    }
  }
`
