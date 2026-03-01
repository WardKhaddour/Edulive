import { gql } from 'graphql-request'

export const BECOME_TEACHER = gql`
  mutation BecomeTeacher(
    $firstName: String
    $lastName: String
    $email: String
    $phoneNumber: String
    $description: String!
    $avatar: Upload
    $linkedin: String
    $website: String
    $x: String
    $youtube: String
  ) {
    becomeTeacher(
      teacher: {
        firstName: $firstName
        lastName: $lastName
        email: $email
        phoneNumber: $phoneNumber
        description: $description
        avatar: $avatar
        linkedin: $linkedin
        website: $website
        x: $x
        youtube: $youtube
      }
    ) {
      id
    }
  }
`
