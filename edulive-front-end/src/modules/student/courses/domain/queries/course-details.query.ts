import { gql } from 'graphql-request'

export const COURSE_DETAILS = gql`
  query CourseDetails($courseId: String!) {
    course(id: $courseId) {
      id
      name
      authorId
      price
      cover
      intro
      description
      totalReviews
      rate
      type
      isAddedToCart
      isEnrolled
      author {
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
      categories {
        id
        name
        icon
      }
      reviews {
        id
        user {
          id
          firstName
          lastName
          avatar
        }
        course {
          id
          name
          authorId
          price
          cover
          intro
          description
          totalReviews
          rate
          type
        }
        rating
        comment
      }
      details {
        ... on RegularCourseDetailsType {
          folders {
            id
            name
            order
            lessons {
              id
              order
              name
              path
            }
          }
        }
        ... on LiveCourseDetailsType {
          id
          capacity
          totalRegisteredStudents
        }
      }
    }
  }
`
