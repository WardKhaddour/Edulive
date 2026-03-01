import { gql } from 'graphql-request'

export const CREATE_FOLDER = gql`
  mutation CreateFolder($name: String!, $courseId: ID!) {
    createFolder(folder: { course: $courseId, name: $name }) {
      id
    }
  }
`
