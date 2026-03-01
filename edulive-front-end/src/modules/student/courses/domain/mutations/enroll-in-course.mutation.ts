import { gql } from 'graphql-request'

export const ENROLL_IN_COURSE = gql`
  mutation EnrollInCourse($courseId: String!) {
    enrollInCourse(course: { courseId: $courseId }) {
      course {
        id
      }
    }
  }
`
