import { gql } from 'graphql-request'

export const CREATE_LESSON = gql`
  mutation CreateLesson($name: String!, $folderId: String!, $file: Upload!) {
    createLesson(lesson: { folder: $folderId, name: $name, file: $file }) {
      id
    }
  }
`
