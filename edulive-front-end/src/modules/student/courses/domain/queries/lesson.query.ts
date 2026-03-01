import { gql } from 'graphql-request'

export const LESSON = gql`
  query Lesson($id: String!) {
    lesson(lessonId: $id) {
      id
      name
      order
      path
    }
  }
`
