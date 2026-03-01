import { gql } from 'graphql-request'

export const LIVE_LESSONS = gql`
  query LiveLessons($courseId: String!) {
    liveLessons(courseId: $courseId) {
      id
      name
      date
      time
      duration
    }
  }
`
