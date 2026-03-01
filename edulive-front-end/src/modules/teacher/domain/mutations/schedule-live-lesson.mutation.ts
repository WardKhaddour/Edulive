import { gql } from 'graphql-request'

export const SCHEDULE_LIVE_LESSON = gql`
  mutation CreateLiveLesson(
    $name: String!
    $course: String!
    $date: DateTime!
    $time: DateTime!
    $duration: Float!
  ) {
    createLiveLesson(
      liveLesson: {
        name: $name
        course: $course
        date: $date
        time: $time
        duration: $duration
      }
    ) {
      id
    }
  }
`
